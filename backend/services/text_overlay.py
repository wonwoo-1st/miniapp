"""응원 메시지 카드 합성기.

사진 위에 반짝이 필터를 입히고 캘리그라피 폰트로 힐링 문구를 렌더링한다.
"""
from __future__ import annotations

import io
import random
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

from utils.gcp_storage import upload_image

FONT_PATH = Path(__file__).resolve().parent.parent / "assets" / "calligraphy.ttf"

MOOD_PHRASES = {
    "happy": [
        "오늘도 {name} 답게 행복하자",
        "{name}, 너의 하루가 빛나길",
    ],
    "comfort": [
        "충분히 사랑스럽고, 충분히 잘하고 있어",
        "{name}, 천천히 가도 괜찮아",
    ],
    "cheer": [
        "{name} 파이팅! 내가 응원할게",
        "오늘의 산책길은 너의 무대야",
    ],
}


async def compose_healing_card(image_bytes: bytes, *, dog_name: str, mood: str) -> dict[str, Any]:
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    image = _apply_sparkle(image)

    phrase = random.choice(MOOD_PHRASES.get(mood, MOOD_PHRASES["happy"]))
    caption = phrase.format(name=dog_name)
    image = _draw_caption(image, caption)

    out = io.BytesIO()
    image.save(out, format="PNG")
    url = await upload_image(out.getvalue(), prefix="healing", ext="png")
    return {"image_url": url, "caption": caption, "mood": mood}


def _apply_sparkle(image: Image.Image) -> Image.Image:
    bright = ImageEnhance.Brightness(image).enhance(1.08)
    soft = bright.filter(ImageFilter.GaussianBlur(radius=0.6))
    return Image.blend(bright, soft, alpha=0.25)


def _draw_caption(image: Image.Image, text: str) -> Image.Image:
    draw = ImageDraw.Draw(image)
    width, height = image.size
    font_size = max(28, width // 18)
    try:
        font = ImageFont.truetype(str(FONT_PATH), font_size)
    except OSError:
        font = ImageFont.load_default()

    bbox = draw.textbbox((0, 0), text, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]
    x = (width - text_w) / 2
    y = height - text_h - height * 0.08

    for dx, dy in ((-2, 0), (2, 0), (0, -2), (0, 2)):
        draw.text((x + dx, y + dy), text, font=font, fill=(255, 255, 255))
    draw.text((x, y), text, font=font, fill=(60, 40, 80))
    return image
