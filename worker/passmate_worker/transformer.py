from __future__ import annotations

from pathlib import Path

from pypdf import PageObject, PdfReader, PdfWriter, Transformation
from pypdf.generic import (
    DecodedStreamObject,
    DictionaryObject,
    NameObject,
)

from .errors import WorkerError
from .final_processor import PdfTransformer
from .models import IssuanceJob


STAMP_FONT_SIZE = 6
STAMP_MARGIN = 8
BAD_STAMP_CHARS = frozenset("()" + chr(92) + chr(13) + chr(10))


def order_stamp_text(job: IssuanceJob) -> str:
    # Order id only: no name, email or phone number in the issued file.
    text = f"PASSMATE ORDER {job.order_id}"
    if not text.isascii() or any(ch in text for ch in BAD_STAMP_CHARS):
        raise WorkerError(
            "INVALID_JOB",
            "order id cannot be stamped safely",
            retryable=False,
        )
    return text


def _stamp_page(width: float, height: float, text: str) -> PageObject:
    page = PageObject.create_blank_page(width=width, height=height)
    font = DictionaryObject(
        {
            NameObject("/Type"): NameObject("/Font"),
            NameObject("/Subtype"): NameObject("/Type1"),
            NameObject("/BaseFont"): NameObject("/Helvetica"),
            NameObject("/Encoding"): NameObject("/WinAnsiEncoding"),
        }
    )
    page[NameObject("/Resources")] = DictionaryObject(
        {
            NameObject("/Font"): DictionaryObject(
                {NameObject("/FPmOrder"): font}
            )
        }
    )
    stream = DecodedStreamObject()
    stream.set_data(
        (
            f"q 0.6 g BT /FPmOrder {STAMP_FONT_SIZE} Tf "
            f"{STAMP_MARGIN * 4} {STAMP_MARGIN} Td ({text}) Tj ET Q"
        ).encode("ascii")
    )
    page[NameObject("/Contents")] = stream
    return page


class PypdfRewriteTransformer(PdfTransformer):
    """Production transformer.

    With stamp_order=True every page gets a small footer with the order id and
    the document metadata records the order and job ids.
    """

    PRODUCER = "PASSMATE PDF Processor"

    def __init__(self, *, stamp_order: bool = False) -> None:
        self.stamp_order = stamp_order

    def transform(
        self,
        *,
        source: Path,
        destination: Path,
        job: IssuanceJob,
    ) -> None:
        try:
            reader = PdfReader(source, strict=True)
        except Exception as exc:
            raise WorkerError(
                "PDF_PROCESS_FAILED",
                f"MASTER PDF could not be parsed: {exc}",
                retryable=False,
            ) from exc

        if reader.is_encrypted:
            raise WorkerError(
                "PDF_PROCESS_FAILED",
                "encrypted MASTER PDFs are not supported",
                retryable=False,
            )

        page_count = len(reader.pages)
        if page_count <= 0:
            raise WorkerError(
                "PDF_PROCESS_FAILED",
                "MASTER PDF contains no pages",
                retryable=False,
            )

        try:
            writer = PdfWriter(clone_from=reader)
            if self.stamp_order:
                text = order_stamp_text(job)
                stamps: dict[tuple[float, float], PageObject] = {}
                for page in writer.pages:
                    box = page.mediabox
                    size = (float(box.left), float(box.bottom), float(box.width), float(box.height))
                    key = (size[2], size[3])
                    if key not in stamps:
                        stamps[key] = _stamp_page(size[2], size[3], text)
                    stamp = stamps[key]
                    if size[0] or size[1]:
                        page.merge_transformed_page(
                            stamp,
                            Transformation().translate(size[0], size[1]),
                        )
                    else:
                        page.merge_page(stamp)
                    page.compress_content_streams()
            metadata: dict[str, str] = {}

            if reader.metadata:
                for key, value in reader.metadata.items():
                    if (
                        isinstance(key, str)
                        and key.startswith("/")
                        and value is not None
                    ):
                        metadata[key] = str(value)

            if self.stamp_order:
                writer.compress_identical_objects(
                    remove_duplicates=True,
                    remove_unreferenced=True,
                )
            metadata["/Producer"] = self.PRODUCER
            if self.stamp_order:
                metadata["/PassmateOrder"] = job.order_id
                metadata["/PassmateJob"] = job.job_id
            writer.add_metadata(metadata)

            destination.parent.mkdir(parents=True, exist_ok=True)
            with destination.open("wb") as target:
                writer.write(target)
        except WorkerError:
            raise
        except Exception as exc:
            raise WorkerError(
                "PDF_PROCESS_FAILED",
                f"PDF rewrite failed: {exc}",
                retryable=True,
            ) from exc

        try:
            verification = PdfReader(destination, strict=True)
            output_pages = len(verification.pages)
        except Exception as exc:
            raise WorkerError(
                "PDF_PROCESS_FAILED",
                f"issued PDF verification failed: {exc}",
                retryable=True,
            ) from exc

        if output_pages != page_count:
            raise WorkerError(
                "PDF_PROCESS_FAILED",
                "issued PDF page count differs from MASTER",
                retryable=False,
            )
