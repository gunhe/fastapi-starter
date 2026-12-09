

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
