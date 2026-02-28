# ColonyCode 架构方案

## 一、项目概述

### 1.1 项目定位

ColonyCode 是一个开源的 AI 编程代理（AI Coding Agent），旨在帮助开发者完成代码编写、调试、重构等开发任务。

### 1.2 核心特性

- **100% 开源**：全部代码开源，可自由使用和修改
- **提供商无关**：不与特定 AI 模型绑定，支持多种模型
- **开箱即用的 LSP 支持**：程序自动生成符合规范的代码
- **客户端/服务器架构**：支持本地运行和远程访问
- **强大的 Agent 系统**：多 Agent 协作，权限动态分配

---

## 二、技术栈

| 层级 | 技术选型 |
|------|----------|
| 运行时 | Node.js 20+ |
| 包管理 | pnpm |
| 构建工具 | Turborepo |
| 服务器框架 | NestJS |
| Web 框架 | Vue 3 + Nuxt 4 |
| 数据库 | SQLite + Drizzle ORM |
| AI SDK | Vercel AI SDK |
| 协议 | HTTP + SSE + WebSocket |

---

## 三、Monorepo 结构

### 3.1 目录结构

```
colonycode/
├── apps/                      # 应用入口（可独立运行）
│   ├── cli/                   # CLI 入口
│   ├── server/                # HTTP/WebSocket 服务器
│   └── web/                   # Web 应用
│
├── packages/                  # 共享包（供应用使用）
│   ├── core/                  # 核心业务逻辑
│   ├── shared/                # 共享类型和工具
│   └── ui/                    # 共享 UI 组件
│
├── plugins/                   # 内置插件
│   ├── agents/                # Agent 插件
│   ├── skills/                # Skill 插件
│   ├── prompts/               # Prompt 插件
│   └── mcp/                   # MCP 服务器插件
│
├── turbo.json                 # Turborepo 构建配置
├── pnpm-workspace.yaml        # pnpm 工作区配置
├── tsconfig.base.json         # 基础 TypeScript 配置
└── package.json               # 根 package.json
```

### 3.2 包依赖关系

```
apps/cli    → packages/core → packages/shared
apps/web    → packages/core → packages/shared → packages/ui
apps/server → packages/core → packages/shared
```

### 3.3 包职责

| 包 | 职责 |
|----|------|
| `apps/cli` | CLI 入口，解析参数、初始化、启动服务 |
| `apps/server` | HTTP/WebSocket 服务器，默认端口 6626 |
| `apps/web` | Web 控制台，Vue 3 + Nuxt 4 |
| `packages/core` | Agent、工具、权限、Provider、存储、MCP、LSP |
| `packages/shared` | 类型定义、常量、工具函数 |
| `packages/ui` | 跨应用共享的 Vue 组件 |

---

## 四、Agent 系统

详见 [Agent 系统设计](./agent系统设计.md)

---

## 五、权限系统

### 5.1 权限分配机制

- Agent 权限完全通过分配决定，不需要继承
- 主 Agent 分配任务时，明确指定子 Agent 的权限
- 每次分配都是全新的权限配置

### 5.2 权限内容

| 权限项 | 说明 |
|--------|------|
| `allowedDirectories` | 允许访问的目录 |
| `allowedTools` | 允许使用的工具 |
| `allowedActions` | 允许执行的操作 |
| `maxBashTimeout` | bash 命令超时限制 |

### 5.3 权限配置示例

```json
{
  "name": "custom_agent",
  "allowedDirectories": ["/project/src"],
  "allowedTools": ["read", "glob", "grep"],
  "maxBashTimeout": 60000
}
```

---

## 六、工具系统

### 6.1 内置工具

| 工具 | 功能 |
|------|------|
| `read` | 读取文件内容 |
| `write` | 写入/创建文件 |
| `edit` | 编辑文件（diff） |
| `glob` | 按模式搜索文件 |
| `grep` | 搜索文件内容 |
| `ls` | 列出目录内容 |
| `bash` | 执行 Shell 命令 |
| `webfetch` | 获取网页内容 |
| `websearch` | 网络搜索 |
| `codesearch` | 代码搜索 |
| `task` | 执行子任务 |
| `skill` | 执行技能插件 |
| `lsp` | LSP 功能调用 |

### 6.2 工具扩展

- 支持 Skill 插件扩展
- 支持项目级和全局级插件

---

## 七、插件系统

### 7.1 插件类型

| 类型 | 说明 |
|------|------|
| `agents` | 扩展子 Agent |
| `skills` | 扩展工具能力 |
| `prompts` | 扩展提示词 |
| `mcp` | 扩展 MCP 服务器 |

### 7.2 插件位置

| 级别 | 位置 | 可提交 Git |
|------|------|------------|
| 全局 | `~/.colonycode/plugins/` | 否 |
| 项目 | `./.colonycode/plugins/` | **是** |
| 内置 | `colonycode/plugins/` | 否 |

### 7.3 加载优先级

项目级 > 全局级 > 内置

---

## 八、存储设计

### 8.1 数据分布

| 数据类型 | 存储位置 | Git 提交 |
|----------|----------|----------|
| 全局配置 | `~/.colonycode/config.json` | 否 |
| 全局插件 | `~/.colonycode/plugins/` | 否 |
| 全局数据 | `~/.colonycode/data/` | 否 |
| 项目配置 | `./.colonycode/config.json` | **是** |
| 项目数据 | `./.colonycode/` | **是** |

### 8.2 项目数据结构

```
project/
├── .colonycode/
│   ├── config.json          # 项目级配置
│   ├── data/
│   │   └── colonycode.db    # SQLite 数据库 (Drizzle)
│   ├── plugins/             # 项目级插件
│   ├── prompts/            # 项目级 Prompt
│   └── sessions/           # 会话历史
│
└── src/                     # 用户代码
```

### 8.3 配置优先级

从高到低：
1. CLI 运行参数
2. 项目配置 `./.colonycode/config.json`
3. 全局配置 `~/.colonycode/config.json`

### 8.4 默认配置文件

首次运行自动生成在 `~/.colonycode/config.json`

---

## 九、MCP 集成

### 9.1 功能

- 启动本地 MCP 服务器
- 发现并连接远程 MCP 服务器
- 将 MCP 工具注册到工具系统

### 9.2 插件支持

- 支持全局 MCP 插件
- 支持项目级 MCP 插件

---

## 十、LSP 集成

### 10.1 设计思路

- 用户只需自然语言交流
- Agent 决定调用哪些 LSP 功能
- 程序自动生成符合规范的代码
- 不需要用户提供代码编辑能力

---

## 十一、配置系统

### 11.1 配置格式

JSON

### 11.2 配置内容

```json
{
  "agents": {},
  "providers": {},
  "mcp": {},
  "plugins": {},
  "permission": {}
}
```

---

## 十二、通信设计

### 12.1 协议

| 协议 | 用途 |
|------|------|
| HTTP | REST API |
| SSE | AI 响应流式推送 |
| WebSocket | 实时状态同步、工具执行进度、用户交互 |

### 12.2 协议分工

| 场景 | 协议 |
|------|------|
| AI 生成代码/回复 | SSE |
| 工具执行进度 | WebSocket |
| 文件变化热更新 | WebSocket |
| 用户发送消息 | WebSocket |
| 实时终端输出 | WebSocket |

### 12.3 会话恢复

- 会话状态持久化存储在服务端
- 刷新页面后通过 session ID 恢复完整对话历史
- 若 AI 正在生成，需重新发送最后一条消息触发续接

### 12.4 API 设计

| 方法 | 路由 | 功能 |
|------|------|------|
| POST | `/api/session` | 创建会话 |
| GET | `/api/session/:id` | 获取会话 |
| POST | `/api/session/:id/message` | 发送消息 |
| GET | `/api/project` | 项目列表 |
| POST | `/api/project` | 创建项目 |
| GET | `/api/config` | 获取配置 |
| PUT | `/api/config` | 更新配置 |


