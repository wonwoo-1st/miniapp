"""다꾸 감성 프로필 카드 레이아웃 빌더.

폴라로이드 + 마스킹테이프 + 스티커 배치 좌표를 결정해 프론트가 렌더링할
JSON 레이아웃을 반환한다. 실제 이미지는 프론트에서 합성/캡처한다.
"""
from __future__ import annotations

import random
from typing import Any

from utils.gcp_storage import upload_image

STICKERS = ["heart", "paw", "bone", "star", "cloud", "ribbon"]
TAPE_COLORS = ["#FFD9E0", "#FFE9B0", "#CDEAC0", "#C9DCFF", "#E8D6FF"]


async def build_profile_layout(profile: dict[str, Any], photo_bytes: bytes) -> dict[str, Any]:
    """프로필 정보 + 사진을 받아 다꾸 레이아웃 명세를 반환."""
    photo_url = await upload_image(photo_bytes, prefix="profile")

    return {
        "photo_url": photo_url,
        "profile": profile,
        "decoration": {
            "tapes": [
                {"color": random.choice(TAPE_COLORS), "x": 8, "y": 6, "rotate": -12},
                {"color": random.choice(TAPE_COLORS), "x": 72, "y": 4, "rotate": 8},
            ],
            "stickers": [
                {"id": random.choice(STICKERS), "x": 78, "y": 70, "scale": 1.1},
                {"id": random.choice(STICKERS), "x": 12, "y": 78, "scale": 0.9},
                {"id": random.choice(STICKERS), "x": 50, "y": 90, "scale": 0.8},
            ],
            "polaroid_caption": _caption_from_profile(profile),
        },
    }


def _caption_from_profile(profile: dict[str, Any]) -> str:
    name = profile.get("name", "우리집 강아지")
    favorites = profile.get("favorites") or []
    if favorites:
        return f"{name} ♡ {favorites[0]} 좋아함"
    return f"{name}의 다이어리"
