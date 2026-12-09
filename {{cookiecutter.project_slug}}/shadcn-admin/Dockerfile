# 构建阶段
# FROM docker.io/library/node:22-alpine as build-stage
FROM docker.1ms.run/node:22-slim as build-stage
WORKDIR /app
# 安装 Git
# 更换为清华源并安装 Git
RUN sed -i 's/deb.debian.org/mirrors.tuna.tsinghua.edu.cn/g' /etc/apt/sources.list.d/debian.sources && \
    sed -i 's/security.debian.org/mirrors.tuna.tsinghua.edu.cn/g' /etc/apt/sources.list.d/debian.sources && \
    apt-get update && \
    apt-get install -y git && \
    rm -rf /var/lib/apt/lists/*

# 复制 package 文件
COPY package*.json ./
COPY pnpm-lock.yaml* ./

# 设置环境变量跳过 lefthook
ENV NPM_CONFIG_LEFTHOOK_INSTALL=false

# 安装依赖
# RUN npm config set registry https://registry.npmmirror.com && npm install pnpm -g || pnpm install --force
# 设置 npm 镜像源并安装 pnpm
RUN npm config set registry https://registry.npmmirror.com && \
    npm install -g pnpm

# 安装依赖 - 使用 pnpm 并强制安装
# RUN pnpm install --force --no-frozen-lockfile
# 安装依赖 - 跳过钩子脚本
RUN pnpm install --force --no-frozen-lockfile --ignore-scripts

# 复制源代码
COPY . .
# 构建项目
RUN pnpm build

# COPY . .
# RUN npm config set registry https://registry.npmmirror.com && npm install && npm run build

FROM docker.1ms.run/nginx:alpine
WORKDIR /usr/share/nginx/html
ENV TZ=Asia/Shanghai
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build-stage /app/dist .
CMD ["nginx", "-g", "daemon off;"]

# 这个地方没有调通，后面再说
# FROM docker.1ms.run/openresty/openresty
# WORKDIR /usr/local/openresty/nginx/html
# ENV TZ=Asia/Shanghai
# COPY nginx.conf /usr/local/openresty/nginx/conf/nginx.conf
# COPY --from=build-stage /app/dist .
# EXPOSE 80