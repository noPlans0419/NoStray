1.启动项目
修改了Dockerfile后，需要重新构建镜像：  docker-compose up --build
在项目根目录执行：  docker-compose up
停止服务：  docker-compose down

前端访问：  http://localhost:5173
后端 API 文档： http://localhost:8000/docs
健康检查：  http://localhost:8000/api/v1/health/
