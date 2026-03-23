from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

def create_app() -> FastAPI:
    app = FastAPI(title="NoStray API", version="0.1.0")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:5173",
            "http://127.0.0.1:5173",
            "http://localhost:5174",
            "http://127.0.0.1:5174",
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.on_event("startup")
    def _startup() -> None:
        from app.core.database import Base, engine
        import app.models.pet

        Base.metadata.create_all(bind=engine)

    # 导入并注册路由
    from app.api.v1 import api_router
    app.include_router(api_router, prefix="/api/v1")

    return app
