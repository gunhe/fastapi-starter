import { defineConfig } from 'vitepress'

// 文档源文件固定放在 docs/src，构建产物输出到 docs/dist
// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'zh-CN',
  title: '项目文档',
  description: '项目文档介绍',

  srcDir: './src',
  outDir: 'dist',

  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/overview' },
      { text: '示例', link: '/examples/markdown-examples' },
      { text: '关于', link: '/about/about' }
    ],

    sidebar: [
      {
        text: '指南',
        items: [
          { text: '项目概述', link: '/guide/overview' },
          { text: '快速开始', link: '/guide/start' },
          { text: '为什么选择', link: '/guide/why' },
          { text: '前端开发', link: '/guide/frontend' },
          { text: '后端开发', link: '/guide/backend' },
          { text: '移动端开发', link: '/guide/miniprogram' },
          { text: '开发规范', link: '/guide/guidelines' },
          { text: '部署指南', link: '/guide/deployment' },
          { text: '更新日志', link: '/guide/changelog' }
        ]
      },
      {
        text: '关于',
        items: [{ text: '关于我们', link: '/about/about' }]
      },
      {
        text: '参考示例',
        collapsed: true,
        items: [
          { text: 'Markdown 扩展', link: '/examples/markdown-examples' },
          { text: '运行时 API', link: '/examples/api-examples' }
        ]
      }
    ],

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',

    search: { provider: 'local' },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
