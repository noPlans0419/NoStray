FROM node:20-alpine

WORKDIR /app

# 复制依赖文件
COPY package*.json ./

# 强制重新安装所有依赖（包括可选依赖），并清理 npm 缓存
RUN rm -rf node_modules package-lock.json && \
    npm cache clean --force && \
    npm install --include=optional --force

# 复制项目源码
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]