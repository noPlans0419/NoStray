from fastapi import APIRouter
from app.api.v1.endpoints import health
from app.api.v1.endpoints import pets

api_router = APIRouter()
api_router.include_router(health.router, prefix="/health", tags=["health"])
api_router.include_router(pets.router, prefix="/pets", tags=["pets"])
