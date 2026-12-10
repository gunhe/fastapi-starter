# 工程文档

## 项目结构

```txt
docs/
├── .vitepress/              # VitePress 配置
│   ├── cache/               # 构建缓存（自动生成）
│   ├── components/          # 首页营销组件（HomeSections / StickyCta 等）
│   ├── composables/         # 组合式函数（滚动显现、CTA 显隐）
│   ├── theme/               # 自定义主题
│   │   ├── Layout.vue       # 布局组件
│   │   ├── index.ts         # 主题入口
│   │   ├── setup.ts         # 主题增强逻辑
│   │   └── styles/          # 样式（tokens / base / dark / print 等）
│   └── config.mts           # 主配置文件（导航、侧边栏、多语言）
├── src/                     # 文档源文件
│   ├── guide/               # 指南
│   │   ├── overview.md      # 项目概述
│   │   ├── start.md         # 快速开始
│   │   ├── why.md           # 为什么选择 FastapiAdmin
│   │   ├── frontend.md      # 前端开发
│   │   ├── backend.md       # 后端开发
│   │   ├── miniprogram.md   # 移动端开发
│   │   ├── guidelines.md    # 开发规范
│   │   ├── changelog.md     # 更新日志
│   │   └── deployment.md    # 部署指南
│   ├── about/               # 关于
│   │   └── about.md         # 关于我们
```

## 快速开始

```bash
cd docs
npm install
npm run docs:dev         # 运行文档工程（默认 http://127.0.0.1:5173）
npm run docs:build        # 构建文档工程
```

构建产物在 dist/ 下，可部署到 Nginx 等静态服务器。