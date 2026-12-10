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

# 设置环境变量跳过 lefthook
ENV NPM_CONFIG_LEFTHOOK_INSTALL=false

# 装 pnpm
RUN npm config set registry https://registry.npmmirror.com && \
    npm install -g pnpm

# 复制 pnpm 相关文件
COPY package.json pnpm-lock.yaml* ./

# 用 pnpm 装（和宿主机一致）
RUN pnpm install --force --no-frozen-lockfile --ignore-scripts

# 复制源码
COPY . .

# 构建
RUN npm run build
# 或者直接 pnpm build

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