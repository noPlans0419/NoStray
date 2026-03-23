from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict


class PetBase(BaseModel):
    name: Optional[str] = None
    breed: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    description: Optional[str] = None
    contact: str
    image_url: str


class PetCreate(PetBase):
    pass


class PetResponse(PetBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime


class PetCreateResponse(BaseModel):
    id: int
    delete_token: str
