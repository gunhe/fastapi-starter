## 环境要求

- Python 3.10 或更高版本
- 支持的操作系统：Windows / macOS / Linux

## 安装

### 创建虚拟环境（推荐）

```bash
python -m venv venv
```

Windows：

```bash
venv\Scripts\activate
```

Linux / macOS：

```bash
source venv/bin/activate
```

### 安装依赖

```bash
pip install -r requirements/base.txt
```

### 生成数据库迁移文件并升级
```bash
# 生成迁移文件
alembic revision --autogenerate -m "init tables"

# 升级到最新
alembic upgrade head
```

## alembic 运维命令

```bash
# 生成迁移文件
alembic revision --autogenerate -m "init tables"

# 升级到最新
alembic upgrade head

# 升级一步
alembic upgrade +1

# 升级到指定版本
alembic upgrade <revision_id>

# 降级一步
alembic downgrade -1

# 回到最开始
alembic downgrade base

# 看当前版本
alembic current

# 看历史
alembic history
```
