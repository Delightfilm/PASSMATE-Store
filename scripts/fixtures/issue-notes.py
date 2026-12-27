"""Offline PASSMATE production processor. Only temporary copies and synthetic order IDs."""
from pathlib import Path
from dataclasses import asdict
import base64, hashlib, json, shutil, sys, tempfile

from pypdf import PdfReader, PdfWriter
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "worker"))
from passmate_worker.final_processor import ProductionPdfProcessor
from passmate_worker.models import IssuanceJob
from passmate_worker.storage import LocalArtifactStore
from passmate_worker.transformer import PypdfRewriteTransformer

def issue():
    jobs = [IssuanceJob.from_payload(x) for x in json.load(sys.stdin)]
    assert len(jobs) == 3 and {j.artifact_code for j in jobs} == {"core","sheet","check"}
    assert all(j.master_key == "notes/c2/2026-v1.0" and j.product_code == "PM-C2" for j in jobs)
    with tempfile.TemporaryDirectory(prefix="pm-offline-") as tmp:
        root = Path(tmp)
        target = root / "master/notes/c2/2026-v1.0"
        target.mkdir(parents=True)
        if len(sys.argv) > 1:
            source = Path(sys.argv[1]).resolve()
            manifest = json.loads((source / "manifest.json").read_text(encoding="utf8"))
            assert manifest["code"] == "c2" and manifest["version"] == jobs[0].product_version
            files = manifest["pdfs"]
        else:
            files = [dict(component=k, pages=n) for k,n in (("CORE",3),("SHEET",2),("CHECK",1))]
        entries = []
        for f in files:
            assert f["component"] in {"CORE","SHEET","CHECK"}
            out = target / (f["component"]+".pdf")
            if "file" in f:
                path = source / Path(f["file"]).name
                assert path.resolve().parent == source and hashlib.sha256(path.read_bytes()).hexdigest() == f["sha256"]
                shutil.copyfile(path,out)
            else:
                w = PdfWriter()
                for _ in range(f["pages"]):
                    w.add_blank_page(width=595,height=842)
                w.write(out)
            entries.append(dict(component=f["component"],file=out.name,sha256=hashlib.sha256(out.read_bytes()).hexdigest()))
        (target/"MASTER_MANIFEST.json").write_text(json.dumps(dict(schema="passmate-note-master/1",
            code="c2",version=jobs[0].product_version,files=entries)), encoding="utf8")
        processor = ProductionPdfProcessor(master_root=root/"master",work_root=root/"work",
            store=LocalArtifactStore(root/"issued"),transformer=PypdfRewriteTransformer(stamp_order=True))
        results = []
        for job in jobs:
            result = processor.process(job)
            path = root/"issued"/result.storage_key
            reader = PdfReader(path)
            count = next(f["pages"] for f in files if f["component"].lower()==job.artifact_code)
            assert len(reader.pages)==count and reader.metadata["/PassmateOrder"] == job.order_id
            assert all(f"PASSMATE ORDER {job.order_id}" in p.extract_text() for p in reader.pages)
            results.append(dict(**asdict(result),code=job.artifact_code,pages=count,body=base64.b64encode(path.read_bytes()).decode()))
        json.dump(results,sys.stdout)

if __name__ == "__main__":
    issue()
