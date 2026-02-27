import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { getSidebar } from 'vitepress-plugin-auto-sidebar'

export default withMermaid(defineConfig({
  title: 'ColonyCode 文档',
  description: 'ColonyCode 项目文档',
  head: [
    ['meta', { name: 'robots', content: 'noindex, nofollow' }]
  ],
  mermaid: {
  },
  vite: {
    server: {
      allowedHosts: ['docs.colonycode.yuexiaoliang.com']
    }
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '架构方案', link: '/架构方案' }
    ],
    sidebar: getSidebar({
      contentRoot: 'docs',
      contentDirs: [
        { path: '', title: '指南' },
        { path: 'reference', title: '参考' }
      ],
      collapsible: true,
      collapsed: false,
      useFrontmatter: true
    })
  },
}))