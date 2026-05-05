"""강아지 코 관상 분석 서비스.

비전 모델로 코 모양/색상/콧구멍 균형/주변 털을 추출한 뒤,
LLM에게 긍정적 어조의 운세 문장과 등급(상/중/하)을 생성하도록 위임한다.
"""
from __future__ import annotations

import base64
import json
import os
from typing import Any

import httpx

GRADES = ("상", "중", "하")


async def analyze_nose(image_bytes: bytes) -> dict[str, Any]:
    """이미지 바이트를 받아 코 관상 결과 JSON을 반환한다."""
    image_b64 = base64.b64encode(image_bytes).decode("ascii")

    prompt = (
        "너는 강아지 코 관상가다. 첨부된 사진의 강아지 코를 보고 "
        "(1) 코 모양, (2) 코 색상, (3) 콧구멍 균형, (4) 주변 털의 분포를 관찰해 "
        "긍정적인 운세 한 단락(80자 이내)과 등급(상/중/하)을 매겨라. "
        "JSON 스키마: {nose_shape, nose_color, nostril_balance, surrounding_fur, "
        "fortune, grade}. 한국어로 답하라."
    )

    api_key = os.environ.get("ANTHROPIC_API_KEY")
    if not api_key:
        return _stub_response()

    async with httpx.AsyncClient(timeout=60) as client:
        response = await client.post(
            "https://api.anthropic.com/v1/messages",
            headers={
                "x-api-key": api_key,
                "anthropic-version": "2023-06-01",
                "content-type": "application/json",
            },
            json={
                "model": "claude-sonnet-4-6",
                "max_tokens": 600,
                "messages": [
                    {
                        "role": "user",
                        "content": [
                            {
                                "type": "image",
                                "source": {
                                    "type": "base64",
                                    "media_type": "image/jpeg",
                                    "data": image_b64,
                                },
                            },
                            {"type": "text", "text": prompt},
                        ],
                    }
                ],
            },
        )
        response.raise_for_status()
        body = response.json()
        text = body["content"][0]["text"]
        return _parse_json(text)


def _parse_json(text: str) -> dict[str, Any]:
    start = text.find("{")
    end = text.rfind("}")
    if start == -1 or end == -1:
        return _stub_response()
    try:
        return json.loads(text[start : end + 1])
    except json.JSONDecodeError:
        return _stub_response()


def _stub_response() -> dict[str, Any]:
    return {
        "nose_shape": "동글동글한 하트형",
        "nose_color": "촉촉한 진한 갈색",
        "nostril_balance": "좌우 대칭이 훌륭함",
        "surrounding_fur": "부드럽고 균일한 단모",
        "fortune": "오늘 산책길에 행운이 따라옵니다. 새로운 친구를 만날 운수!",
        "grade": "상",
    }
