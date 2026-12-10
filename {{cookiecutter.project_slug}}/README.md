# {{ cookiecutter.project_name }}

FastAPI + Shadcn Admin 全栈项目，内置 Alembic 数据库迁移、VitePress 文档和 Docker Compose 开发环境。

## 快速开始

只需安装 Docker 与 Docker Compose。

```bash
# 构建并启动前端、后端、文档
docker compose up -d --build

# 首次启动时初始化数据库
docker compose exec backend alembic revision --autogenerate -m "init tables"
docker compose exec backend alembic upgrade head
```

启动后可访问：

- 前端：http://localhost:{{ cookiecutter.frontend_port }}
- 后端 OpenAPI 文档：http://localhost:{{ cookiecutter.backend_port }}/docs/
- 项目文档：http://localhost:{{ cookiecutter.docs_port }}

常用命令：

```bash
docker compose ps        # 查看服务状态
docker compose logs -f   # 查看日志
docker compose down      # 停止服务
```

## 本地开发

前端更适合在本地运行：

```bash
docker compose stop frontend
cd shadcn-admin
pnpm install
pnpm dev
```

## 数据库迁移

```bash
# 自动生成迁移
docker compose exec backend alembic revision --autogenerate -m 'message'

# 应用最新变更
docker compose exec backend alembic upgrade head
```

更多信息请参考 [Alembic 教程](https://alembic.sqlalchemy.org/en/latest/tutorial.html)。

## 后端测试

```bash
docker compose run backend pytest --cov --cov-report term-missing
```

## 依赖变更后重新构建

```bash
docker compose up -d --build
```

## 代码规范

项目已配置 pre-commit 钩子。参考[安装 pre-commit](https://pre-commit.com/)，然后执行：

```bash
pre-commit install
```

## 单一 Docker 镜像

根目录的 `Dockerfile` 会构建一个由 FastAPI 直接托管前端静态资源的单体镜像，适合直接部署到 Heroku、Fly.io 或任意支持 Docker 的平台。

## 致谢

基于 [FastAPI Starter](https://github.com/gaganpreet/fastapi-starter) 创建。
