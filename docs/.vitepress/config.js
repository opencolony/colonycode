import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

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
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '架构方案', link: '/架构方案' },
          { text: 'Agent 系统设计', link: '/agent系统设计' },
          { text: 'Agent 人类介入', link: '/agent人类介入' },
          { text: 'Agent 协作流程', link: '/agent协作流程' },
          { text: 'Agent 类型定义', link: '/agent类型定义' },
          { text: 'Mermaid 测试', link: '/mermaid-test' }
        ]
      },
      {
        text: '参考',
        collapsed: false,
        items: [
          { text: '项目介绍', link: '/reference/01-项目介绍' },
          { text: '技术栈概览', link: '/reference/02-技术栈概览' },
          { text: '项目结构', link: '/reference/03-项目结构' },
          { text: '客户端-服务器架构', link: '/reference/04-客户端-服务器架构' },
          { text: 'Agent 系统', link: '/reference/05-Agent系统' },
          { text: '工具系统', link: '/reference/06-工具系统' },
          { text: '权限控制系统', link: '/reference/07-权限控制系统' },
          { text: 'LSP 支持', link: '/reference/08-LSP支持' },
          { text: 'MCP 集成', link: '/reference/09-MCP集成' },
          { text: 'AI 提供商抽象', link: '/reference/10-AI提供商抽象' },
          { text: '数据库设计', link: '/reference/11-数据库设计' },
          { text: '构建与部署', link: '/reference/12-构建与部署' }
        ]
      }
    ]
  }
}))