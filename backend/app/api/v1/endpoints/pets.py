"""
宠物信息管理 API 路由

功能：
- GET /pets        获取所有宠物列表
- GET /pets/{id}   获取单个宠物详情
- POST /pets       发布新宠物，返回删除密码

说明：
- 使用 SQLite 持久化存储。
- delete_token 仅在创建时返回，服务端保存其哈希用于后续删除校验。

路由前缀：/api/v1/pets
版本：v0.1.0
创建日期：2026-03-22
"""

import hashlib
import secrets
from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.pet import Pet
from app.schemas.pet import PetCreate, PetCreateResponse, PetResponse

router = APIRouter()

@router.get("/", response_model=List[PetResponse])
def get_pets(db: Session = Depends(get_db)):
    pets = db.scalars(select(Pet).order_by(Pet.id.desc())).all()
    return pets


@router.get("/{pet_id}", response_model=PetResponse)
def get_pet(pet_id: int, db: Session = Depends(get_db)):
    pet = db.get(Pet, pet_id)
    if pet is None:
        raise HTTPException(status_code=404, detail="Pet not found")
    return pet


@router.post("/", response_model=PetCreateResponse)
def create_pet(pet_data: PetCreate, db: Session = Depends(get_db)):
    delete_token = secrets.token_urlsafe(6)
    delete_token_hash = hashlib.sha256(delete_token.encode("utf-8")).hexdigest()

    pet = Pet(**pet_data.model_dump(), delete_token_hash=delete_token_hash)
    db.add(pet)
    db.commit()
    db.refresh(pet)

    return PetCreateResponse(id=pet.id, delete_token=delete_token)
