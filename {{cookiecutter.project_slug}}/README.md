# {{ cookiecutter.project_name }}

## 功能特性

- FastAPI
- React Admin
- SQLAlchemy 与 Alembic
- Pre-commit 钩子（black、autoflake、isort、flake8、prettier）
- Github Action
- Dependabot 配置
- Docker 镜像

## 须知

本项目前端使用 React Admin。建议先跟随快速教程了解 [React Admin](https://marmelab.com/react-admin/Tutorial.html) 的工作方式。

## 第一步：快速开始

执行数据库迁移

```bash
# 生成迁移文件
alembic revision --autogenerate -m "init tables"

# 升级到最新
alembic upgrade head
```

使用 docker compose 启动本地开发实例

```bash
# 构建
docker-compose build --no-cache

# 启动
docker compose up -d

# 生成迁移文件
docker compose exec backend alembic revision --autogenerate -m "init tables"

# 执行数据库迁移
docker compose exec backend alembic upgrade head

# 创建测试用数据库
# docker compose exec postgres createdb apptest -U postgres
```

然后可以访问以下地址：

- 后端 OpenAPI 文档：http://localhost:{{ cookiecutter.backend_port }}/docs/
- 前端：http://localhost:{{ cookiecutter.frontend_port }}

### 第二步：配置 pre-commit 钩子与数据库

使用已配置好的 pre-commit 钩子保持代码整洁。请参考[安装 pre-commit 的说明](https://pre-commit.com/)。安装完成后，运行以下命令将钩子安装到 git 仓库：

```bash
pre-commit install
```

### 本地开发

docker compose 中的后端服务配置为代码更新后自动重载。不过前端更适合在本地开发。

```bash
docker compose stop frontend
cd frontend
yarn
yarn start
```

如果你想连接默认主机（localhost:{{ cookiecutter.backend_port }}）以外的地址，可以设置 `REACT_APP_API_BASE` 环境变量：

```bash
export REACT_APP_API_BASE=http://mydomain.name:8000
yarn start
```

别忘了编辑 `.env` 文件并更新 `BACKEND_CORS_ORIGINS` 的值（将 `http://mydomain:{{ cookiecutter.frontend_port }}` 加入允许的来源）。

### 重新构建容器

如果你新增了依赖，需要这样重新构建容器：

```bash
docker compose up -d --build
```

### 重新生成前端 API 包

无需手写前端 API 客户端，本项目使用 OpenAPI Generator。可以用以下命令重新生成后端 API 的 TypeScript 绑定：

```bash
yarn genapi
```

### 数据库迁移

使用 alembic 时最常用的两条命令如下。更多信息请参考 [Alembic 教程](https://alembic.sqlalchemy.org/en/latest/tutorial.html)。

```bash
# 自动生成迁移
docker compose exec backend alembic revision --autogenerate -m 'message'

# 应用最新变更
docker compose exec backend alembic upgrade head
```

### 后端测试

`Backend` 服务使用名为 `apptest` 的硬编码数据库。请先确保已创建该数据库：

```bash
docker compose exec postgres createdb apptest -U postgres
```

然后运行测试：

```bash
docker compose run backend pytest --cov --cov-report term-missing
```

### 单一 Docker 镜像

项目提供了一个单体（单一）Docker 镜像，使用 FastAPI 提供静态资源。

你可以用这个镜像直接部署到 Heroku、Fly.io 或任何能运行 Dockerfile 的地方，而无需搭建复杂的前后端分离镜像结构。

## 常用配方

#### 构建并上传 Docker 镜像到仓库

在 `.github/workflows/test.yaml` 中配置 [**build-push-action**](https://github.com/marketplace/actions/build-and-push-docker-images)。

## 致谢

基于 [FastAPI Starter](https://github.com/gaganpreet/fastapi-starter) 创建
