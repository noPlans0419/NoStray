1.启动项目
修改了Dockerfile后，需要重新构建镜像：  docker-compose up --build
在项目根目录执行：  docker-compose up
停止服务：  docker-compose down

前端访问：  http://localhost:5173
后端 API 文档： http://localhost:8000/docs
健康检查：  http://localhost:8000/api/v1/health/
SQLite 数据库文件：backend/nostray.db（默认；docker-compose 环境变量可指定为 backend/test.db）

2.版本控制

v0.1-基础信息展示和发布
目标：用户能浏览宠物列表，发布新宠物信息，查看详情。
后端（已实现）：
- 新增健康检查接口：GET /api/v1/health/
- 新增宠物 API：GET /api/v1/pets、GET /api/v1/pets/{id}、POST /api/v1/pets
- 数据存储：SQLite（默认 backend/nostray.db；docker-compose 下为 backend/test.db）
- 新增数据表：pets（id, name, breed, age, gender, description, contact, image_url, delete_token_hash, created_at）
- 提供交互式 API 文档：/docs
- 已启用 CORS：允许前端从 localhost:5173 访问后端 API

前端（已实现）：
- 新增页面：首页列表、详情页、发布页（Vue Router）
- 新增组件：Layout（仅侧边栏）、Sidebar、PetList、PetCard、PetDetail、PetForm
- UI 全面 Element Plus 化：菜单/布局/卡片/表单/按钮/消息提示
- 数据联通：停止使用 mock，改为调用 /api/v1/pets* 获取列表与详情
- 发布功能：发布表单提交到后端（POST /api/v1/pets），并展示创建成功提示与 delete_token
- 导航优化：Publish 菜单下拉两项（New / Update，Update 暂为占位页）
- 表单优化：必填/选填分区、Photo 本地选择并预览、Age 数字输入 + year/month/day 单位拼接
- 渲染优化：详情页图片固定框缩放展示，长文本/长字段自动换行避免溢出



v0.2 – 领养申请功能
目标：用户可提交领养申请，后端记录申请。
后端：
领养申请表（id, pet_id, applicant_name, applicant_contact, message, created_at）
API：
POST /pets/{id}/applications – 提交申请
GET /pets/{id}/applications – 获取某个宠物的申请列表（仅供演示或未来管理）
前端：
在宠物详情页增加“申请领养”表单（姓名、联系方式、留言）
提交后显示成功提示



v0.3 – 信息管理（删除功能）
目标：发布者可使用删除密码删除自己的宠物信息。
后端：
宠物发布时生成随机删除密码（存储哈希）
API：
DELETE /pets/{id}?token=xxx – 验证密码并删除
前端：
发布成功后展示删除密码，提示用户保存
在详情页增加“删除宠物”按钮，弹窗输入密码，调用删除接口



v0.4 – 图片上传支持（可选）
目标：支持用户上传宠物照片（而非仅 URL）。
后端：
使用 FastAPI 的文件上传功能，保存图片到本地或对象存储
修改 POST /pets 支持图片文件
前端：
发布表单增加图片上传控件
列表/详情展示图片



v0.5 – 筛选与搜索
目标：支持按品种、性别、年龄范围筛选宠物。
后端：
GET /pets 增加查询参数（breed, gender, min_age, max_age）
前端：
增加筛选控件，动态请求列表



v0.6 – 用户认证（可选）
目标：引入用户系统，发布和申请与用户账号关联。
后端：
用户表、JWT 认证
发布宠物时绑定用户 ID，用户可管理自己的宠物
申请记录关联用户
前端：
注册/登录页面
个人中心（我的发布、我的申请）
