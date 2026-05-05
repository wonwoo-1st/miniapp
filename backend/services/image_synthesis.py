"""미니미 사진관 합성기.

원본 강아지 사진의 누끼를 따고 30% 크기로 줄인 미니미들을
원본 주변에 무작위로 배치한다.
"""
from __future__ import annotations

import io
import random
from typing import Any

from PIL import Image

from utils.gcp_storage import upload_image

try:
    from rembg import remove as _rembg_remove
except ImportError:  # 테스트 환경 등 의존성 누락 시 폴백
    _rembg_remove = None


async def synthesize_mini_me(image_bytes: bytes, *, count: int = 3) -> dict[str, Any]:
    base = Image.open(io.BytesIO(image_bytes)).convert("RGBA")
    cutout = _remove_background(image_bytes)

    canvas = base.copy()
    width, height = canvas.size
    mini_size = (int(width * 0.3), int(height * 0.3))
    mini = cutout.resize(mini_size, Image.LANCZOS)

    placements = _pick_placements(canvas.size, mini.size, count=count)
    for x, y in placements:
        canvas.alpha_composite(mini, dest=(x, y))

    out = io.BytesIO()
    canvas.convert("RGB").save(out, format="PNG")
    url = await upload_image(out.getvalue(), prefix="mini-me", ext="png")
    return {"image_url": url, "placements": placements}


def _remove_background(image_bytes: bytes) -> Image.Image:
    if _rembg_remove is None:
        return Image.open(io.BytesIO(image_bytes)).convert("RGBA")
    cut = _rembg_remove(image_bytes)
    return Image.open(io.BytesIO(cut)).convert("RGBA")


def _pick_placements(
    canvas_size: tuple[int, int],
    mini_size: tuple[int, int],
    *,
    count: int,
) -> list[tuple[int, int]]:
    cw, ch = canvas_size
    mw, mh = mini_size
    spots: list[tuple[int, int]] = []
    for _ in range(count):
        x = random.randint(0, max(0, cw - mw))
        y = random.randint(int(ch * 0.4), max(int(ch * 0.4), ch - mh))
        spots.append((x, y))
    return spots
