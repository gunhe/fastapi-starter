# 工程文档

基于 VitePress 的文档脚手架。文档内容统一放在 `docs/src`，配置在 `docs/.vitepress/config.mts`。

## 项目结构

```txt
docs/
├── .vitepress/
│   └── config.mts           # 站点配置（导航、侧边栏、搜索）
├── src/                     # 文档源文件
│   ├── index.md             # 首页
│   ├── guide/               # 指南
│   │   ├── overview.md      # 项目概述
│   │   ├── start.md         # 快速开始
│   │   ├── why.md           # 为什么选择
│   │   ├── frontend.md      # 前端开发
│   │   ├── backend.md       # 后端开发
│   │   ├── miniprogram.md   # 移动端开发
│   │   ├── guidelines.md    # 开发规范
│   │   ├── deployment.md    # 部署指南
│   │   └── changelog.md     # 更新日志
│   ├── about/
│   │   └── about.md         # 关于我们
│   └── examples/            # VitePress 能力示例（可删除）
├── package.json
└── README.md
```

## 快速开始

```bash
cd docs
npm install
npm run docs:dev          # 本地开发，默认 http://127.0.0.1:5173
npm run docs:build        # 构建静态站点
npm run docs:preview      # 本地预览构建产物
```

构建产物输出到 `docs/dist`，可部署到 Nginx 等静态服务器。

## Docker

```bash
docker build -t project-docs .
docker run --rm -p 8080:80 project-docs
```

访问 `http://localhost:8080`。镜像为多阶段构建：Node 负责构建，Nginx 负责托管 `dist`。

## 新增页面

1. 在 `src/guide/` 下新建 Markdown 文件，例如 `src/guide/faq.md`。
2. 在 `.vitepress/config.mts` 的 `sidebar['/guide/']` 中加一项：

```ts
{ text: '常见问题', link: '/guide/faq' }
```

## 配置说明

- `srcDir: './src'`：固定文档源目录。
- `outDir: 'dist'`：构建产物输出到 `docs/dist`。
- `sidebar`：全局侧边栏，三个目录的内容一起展示；新增页面时在对应分组里追加。
