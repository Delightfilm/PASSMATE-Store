from __future__ import annotations

import hashlib
import json
from pathlib import Path
import tempfile
import unittest

from pypdf import PdfReader, PdfWriter

from passmate_worker.errors import WorkerError
from passmate_worker.final_processor import ProductionPdfProcessor
from passmate_worker.models import IssuanceJob
from passmate_worker.storage import LocalArtifactStore
from passmate_worker.transformer import PypdfRewriteTransformer

ORDER_ID = "6f1c2b9e-0d7a-4c55-9b0e-2a1f3c4d5e6f"


def job(artifact_code: str = "core", master_key: str | None = "notes/gas/2026-v1.1") -> IssuanceJob:
    return IssuanceJob(
        schema_version=1,
        job_id="7a8b9c0d-1111-2222-3333-444455556666",
        lease_token="lease-001",
        attempt=1,
        generation=1,
        order_id=ORDER_ID,
        order_item_id="item-001",
        product_code="PM-GAS",
        product_version="2026-v1.1",
        edition_year=None,
        artifact_code=artifact_code,
        master_key=master_key,
    )


def write_pdf(path: Path, pages: int) -> str:
    writer = PdfWriter()
    for _ in range(pages):
        writer.add_blank_page(width=595.92, height=841.92)
    writer.write(path)
    return hashlib.sha256(path.read_bytes()).hexdigest()


class NoteComponentTests(unittest.TestCase):
    def fixture(self, root: Path) -> ProductionPdfProcessor:
        version_dir = root / "master" / "notes" / "gas" / "2026-v1.1"
        version_dir.mkdir(parents=True)
        files = []
        for component, pages in (("CORE", 3), ("SHEET", 2), ("CHECK", 1)):
            digest = write_pdf(version_dir / f"{component}.pdf", pages)
            files.append({"component": component, "file": f"{component}.pdf", "sha256": digest})
        (version_dir / "MASTER_MANIFEST.json").write_text(
            json.dumps({"schema": "passmate-note-master/1", "code": "gas", "version": "2026-v1.1", "files": files}),
            encoding="utf-8",
        )
        return ProductionPdfProcessor(
            master_root=root / "master",
            work_root=root / "work",
            store=LocalArtifactStore(root / "issued"),
            transformer=PypdfRewriteTransformer(stamp_order=True),
        )

    def test_each_component_is_issued_with_order_stamp(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            processor = self.fixture(root)
            for code, pages in (("core", 3), ("sheet", 2), ("check", 1)):
                result = processor.process(job(code))
                issued = root / "issued" / result.storage_key
                reader = PdfReader(issued)
                self.assertEqual(len(reader.pages), pages)
                for page in reader.pages:
                    self.assertIn(f"PASSMATE ORDER {ORDER_ID}", page.extract_text())
                self.assertEqual(reader.metadata.get("/PassmateOrder"), ORDER_ID)
                self.assertTrue(result.storage_key.startswith("issued/PM-GAS/2026-v1.1/"))

    def test_component_job_requires_master_key(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            processor = self.fixture(Path(temp))
            with self.assertRaises(WorkerError):
                processor.process(job("core", master_key=None))

    def test_master_key_cannot_escape_root(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            processor = self.fixture(Path(temp))
            for key in ("../notes/gas/2026-v1.1", "notes//gas", "notes/gas/2026-v1.1/../../x"):
                with self.assertRaises(WorkerError):
                    processor.process(job("core", master_key=key))

    def test_tampered_master_is_refused(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            processor = self.fixture(root)
            write_pdf(root / "master" / "notes" / "gas" / "2026-v1.1" / "SHEET.pdf", 5)
            with self.assertRaises(WorkerError) as ctx:
                processor.process(job("sheet"))
            self.assertEqual(ctx.exception.code, "MASTER_VERSION_MISMATCH")

    def test_version_mismatch_is_refused(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            processor = self.fixture(Path(temp))
            bad = IssuanceJob(**{**job("core").__dict__, "product_version": "2026-v1.0"})
            with self.assertRaises(WorkerError):
                processor.process(bad)

    def test_unknown_component_is_refused(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            processor = self.fixture(Path(temp))
            with self.assertRaises(WorkerError):
                processor.process(job("pass_pack"))

    def test_claim_payload_master_key_is_optional(self) -> None:
        payload = {k: v for k, v in job().__dict__.items()}
        payload.pop("master_key")
        self.assertIsNone(IssuanceJob.from_payload(payload).master_key)
        payload["master_key"] = "notes/gas/2026-v1.1"
        self.assertEqual(IssuanceJob.from_payload(payload).master_key, "notes/gas/2026-v1.1")


if __name__ == "__main__":
    unittest.main()
