ARG PYTHON_VER=3.14

FROM python:${PYTHON_VER}-slim AS base

WORKDIR /app

ENV PYTHONUNBUFFERED=1

# ===================== 彻底清空官方源 + 只留清华源 =====================
RUN rm -f /etc/apt/sources.list.d/*.sources \
    && echo "deb https://mirrors.tuna.tsinghua.edu.cn/debian bookworm main contrib non-free" > /etc/apt/sources.list \
    && echo "deb https://mirrors.tuna.tsinghua.edu.cn/debian-security bookworm-security main contrib non-free" >> /etc/apt/sources.list \
    && echo "deb https://mirrors.tuna.tsinghua.edu.cn/debian bookworm-updates main contrib non-free" >> /etc/apt/sources.list \
    && apt-get update \
    && apt-get install -y --no-install-recommends procps \
    && apt-get clean \
    && apt-get autoremove -y \
    && rm -rf /var/lib/apt/lists/*
# ======================================================================

# ======================================================================
# 安装依赖包
# ======================================================================
COPY requirements/ ./requirements/

# RUN pip install --no-cache-dir -r requirement.txt -i http://mirrors.aliyun.com/pypi/simple/ --trusted-host mirrors.aliyun.com
RUN pip install --no-cache-dir -r requirements/base.txt -i https://pypi.tuna.tsinghua.edu.cn/simple --trusted-host pypi.tuna.tsinghua.edu.cn
RUN pip install --no-cache-dir -r requirements/db/sqlite.txt -i https://pypi.tuna.tsinghua.edu.cn/simple --trusted-host pypi.tuna.tsinghua.edu.cn

COPY . .

CMD uvicorn --host 0.0.0.0 --port 8000 main:app