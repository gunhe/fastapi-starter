# FastAPI-Starter

简体中文 | [English](./README.en.md)


一个基于 FastAPI 的脚手架，重度依赖现有的插件/框架。集成 OpenAPI Generator 生成 TypeScript 客户端，使用 FastAPI Users 处理认证，异步优先，基于 SQLAlchemy 2.0。

---

## 特性

- 遵循**最佳实践**：工厂模式，使用环境变量进行配置
- 使用 [**FastAPI Users**](https://github.com/fastapi-users/fastapi-users) 实现用户注册、模型定义与认证
- 使用 [**React-Admin**](https://marmelab.com/react-admin/) 的现代管理后台
- **GitHub Action** 用于构建 Docker 镜像并运行自动化测试
- **Dependabot** 配置，保持项目依赖更新
- 通过 [**OpenAPI-Generator**](https://github.com/OpenAPITools/openapi-generator/) 根据 OpenAPI 规范自动生成前端 TypeScript 绑定，后端变更时无需手写/更新代码
- 基于 **SQLAlchemy 2.0** 的异步优先代码库，使用 Alembic 管理数据库迁移
- 内置示例测试的 **pytest**
- 基于 **Cypress** 的集成测试
- 前后端均提供 Docker 镜像
- 额外提供 Dockerfile（由后端直接托管前端），便于直接用于生产部署
- 集成 [Black](https://github.com/psf/black)、[autoflake](https://github.com/PyCQA/autoflake)、[isort](https://github.com/pycqa/isort)、[flake8](https://github.com/PyCQA/flake8)、[prettier](https://github.com/prettier/prettier)、[eslint](https://github.com/eslint/eslint) 的 pre-commit 钩子，保持一致的代码规范


## 如何使用

本地需安装 Python 3 和 pip。运行 [cookiecutter](https://cookiecutter.readthedocs.io) 命令（至少 1.7 版本），按提示输入即可。

```bash
pip3 install cookiecutter
cookiecutter https://github.com/gunhe/fastapi-starter
```

### 输入变量

生成器（cookiecutter）会询问一些数据，建议在生成项目前提前准备好。

输入变量及其默认值如下：

* `project_name`：项目名称
* `project_slug`：适合开发使用的项目名，默认基于项目名称生成
* `backend_port`：本地后端端口
* `front_end_port`：本地前端端口
* `docs_port`：本地文档端口


如果希望跟踪上游（即本模板）的更新，建议使用与 Cookiecutter 完全兼容的 [Cruft](https://cruft.github.io/cruft/)。

```bash
pip3 install cruft
cruft create https://github.com/gunhe/fastapi-starter
```

使用 cruft 会生成名为 `.cruft.json` 的元数据文件（请勿删除）。之后可通过以下命令更新到当前版本的 cookiecutter，并把改动导入你生成的项目：

```bash
cruft update
```
