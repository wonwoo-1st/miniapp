"""Google Cloud Storage 업로드 유틸.

GCS 버킷이 설정되어 있으면 업로드 후 공개 URL을 반환하고,
설정되지 않은 로컬 환경에서는 data URL을 반환해 e2e 흐름이 가능하도록 한다.
"""
from __future__ import annotations

import base64
import os
import uuid

try:
    from google.cloud import storage
except ImportError:  # 로컬/테스트 환경
    storage = None  # type: ignore[assignment]


async def upload_image(image_bytes: bytes, *, prefix: str, ext: str = "jpg") -> str:
    bucket_name = os.environ.get("GCS_BUCKET")
    if not bucket_name or storage is None:
        encoded = base64.b64encode(image_bytes).decode("ascii")
        return f"data:image/{ext};base64,{encoded}"

    client = storage.Client()
    bucket = client.bucket(bucket_name)
    blob_name = f"{prefix}/{uuid.uuid4().hex}.{ext}"
    blob = bucket.blob(blob_name)
    blob.upload_from_string(image_bytes, content_type=f"image/{ext}")
    return blob.public_url
