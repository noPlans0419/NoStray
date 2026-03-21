from fastapi import FastAPI

def create_app() -> FastAPI:
    app = FastAPI(title="NoStray API", version="0.1.0")

    # 导入并注册路由
    from app.api.v1 import api_router
    app.include_router(api_router, prefix="/api/v1")

    return app
