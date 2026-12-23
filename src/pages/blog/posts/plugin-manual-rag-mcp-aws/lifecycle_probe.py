"""Offline characterization; real pipeline and fictional PDF, fake AWS providers.

Run from project root: PYTHONPATH=.:tests uv run python /path/to/lifecycle_probe.py
This deliberately does not contact AWS, measure real search quality, or change code.
"""
from test_cloud import FakeS3, FakeTable, FakeVectors, FakeEmbedder, S3_BUCKET, SOURCE
from backend.rag.aws_clients import VectorHit
from backend.rag.aws_retrieval import ActiveManualIndex
from backend.rag.documents import ChunkConfig
from backend.rag.ingestion import ManualIngestion, SourceEvent
from backend.rag.retrieval import Filters

class RankedVectors(FakeVectors):
    max_top_k = 30
    order: list[str] = []
    def query(self, values, top_k, filters):
        return [
            VectorHit(key, i / 100, self.records[key].metadata)
            for i, key in enumerate(self.order[:top_k])
        ]

class Content:
    bucket = S3_BUCKET
    def __init__(self, s3):
        self.s3 = s3
    def get_text(self, key):
        return self.s3.objects[key].decode("utf-8")

s3, table, vectors, embedder = FakeS3(), FakeTable(), RankedVectors(), FakeEmbedder()
worker = ManualIngestion(s3, table, embedder, vectors, S3_BUCKET, ChunkConfig(dimensions=2))
search = ActiveManualIndex(
    vectors, Content(s3), table, "Personal",
    lambda key, version: s3.head_object(Bucket=S3_BUCKET, Key=key)["VersionId"] == version,
)
filters = Filters(plugin="Hinge Comp", version="1.0", collection_id="Personal")

def process(seq):
    worker.process(SourceEvent(S3_BUCKET, SOURCE, seq))
    assert table.row is not None
    return dict(table.row)

def hits():
    return search.search([1.0, 0.0], 1, filters)

old = process("1")
old_keys = [r.key for r in vectors.records.values() if r.metadata["snapshot"] == old["active_snapshot"]]
assert len(old_keys) >= 2
vectors.order = old_keys
assert hits() and hits()[0].chunk.snapshot == old["active_snapshot"]
print("Before replacement:", old["status"], len(hits()), "hit in old snapshot")

# Same document key and metadata; different bytes, same extractable manual text.
s3.versions["v2"] = s3.versions["v1"] + b"\n"
s3.version = "v2"
assert not hits()
print("Replacement uploaded, before worker:", table.row["status"], len(hits()), "hits")
vectors.fail = True
try:
    process("2")
except RuntimeError as exc:
    assert "simulated partial provider batch" in str(exc), exc
else:
    raise AssertionError("Expected simulated vector failure")
assert table.row["status"] == "failed"
assert table.row["active_snapshot"] == old["active_snapshot"]
assert not hits()
print("Failed replacement: old pointer retained; query withheld", len(hits()), "hits")

vectors.fail = False
new = process("2")
assert new["status"] == "active" and new["active_snapshot"] != old["active_snapshot"]
assert new["source_version"] == "v2"
new_keys = [r.key for r in vectors.records.values() if r.metadata["snapshot"] == new["active_snapshot"]]
assert new_keys
vectors.order = new_keys + old_keys
assert hits() and hits()[0].chunk.snapshot == new["active_snapshot"]
print("After successful retry:", new["status"], len(hits()), "hit in new snapshot")

# Simulate a search rank ordering with two retired hits before an active hit.
# k=1, implementation fetches 2 candidates, not 3. No stale evidence is returned,
# but the eligible passage at rank 3 is invisible to the search.
vectors.order = old_keys[:2] + new_keys
assert not hits()
print("Retired rank-1/rank-2 vectors: active rank-3 candidate not fetched;", len(hits()), "hits")
