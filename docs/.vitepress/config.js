import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import Sidebar from '@docs-site/vitepress-plugin-sidebar-resolve'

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
    },
    plugins: [Sidebar({
      titleFormMd: true
    })]
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '架构方案', link: '/架构方案' },
      { text: 'OpenCode', link: '/opencode' },
    ],
  },
}))
