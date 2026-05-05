from fastapi import APIRouter, File, Form, UploadFile
from pydantic import BaseModel

from services.ai_physiognomy import analyze_nose
from services.image_synthesis import synthesize_mini_me
from services.profile_generator import build_profile_layout
from services.text_overlay import compose_healing_card

router = APIRouter()


class ProfilePayload(BaseModel):
    name: str
    birthday: str | None = None
    weight_kg: float | None = None
    personality: list[str] = []
    favorites: list[str] = []


@router.post("/physiognomy")
async def physiognomy(image: UploadFile = File(...)) -> dict:
    image_bytes = await image.read()
    return await analyze_nose(image_bytes)


@router.post("/profile")
async def profile(payload: ProfilePayload, photo: UploadFile = File(...)) -> dict:
    photo_bytes = await photo.read()
    return await build_profile_layout(payload.model_dump(), photo_bytes)


@router.post("/healing-card")
async def healing_card(
    image: UploadFile = File(...),
    dog_name: str = Form(...),
    mood: str = Form("happy"),
) -> dict:
    image_bytes = await image.read()
    return await compose_healing_card(image_bytes, dog_name=dog_name, mood=mood)


@router.post("/mini-me")
async def mini_me(image: UploadFile = File(...), count: int = Form(3)) -> dict:
    image_bytes = await image.read()
    return await synthesize_mini_me(image_bytes, count=count)
