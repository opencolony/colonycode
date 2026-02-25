# MCP 集成

## 概述

MCP (Model Context Protocol) 是一个开放协议，允许 AI 模型与外部工具和服务进行标准化交互。OpenCode 完整支持 MCP。

## MCP 架构

```
┌─────────────────────────────────────────────┐
│              OpenCode                        │
├─────────────────────────────────────────────┤
│  MCP Client                                 │
│  ┌─────────────────────────────────────────┐ │
│  │  MCP Tool       │  MCP Resource        │ │
│  │  (工具调用)      │  (资源访问)           │ │
│  └─────────────────────────────────────────┘ │
└──────────────────┬──────────────────────────┘
                   │ MCP Protocol
                   ▼
┌─────────────────────────────────────────────┐
│           MCP Server (External)              │
│  - 工具提供                                    │
│  - 资源提供                                    │
│  - 认证处理                                    │
└─────────────────────────────────────────────┘
```

## 核心功能

### 1. MCP 工具执行

将 MCP 服务器提供的工具集成到 OpenCode 工具系统中：

```typescript
// MCP 工具定义
{
  name: 'mcp_tool',
  server: 'mcp-server-name',
  tool: 'external_tool',
  description: 'External tool from MCP'
}
```

### 2. MCP OAuth 认证

支持 OAuth 认证流程：

```typescript
// OAuth 配置
{
  server: 'mcp-server',
  auth: {
    type: 'oauth',
    clientId: 'xxx',
    clientSecret: 'xxx',
    authorizationUrl: 'https://...',
    tokenUrl: 'https://...',
  }
}
```

### 3. MCP 服务器管理

启动和管理 MCP 服务器：

```typescript
// 服务器管理
{
  command: 'npx',
  args: ['-y', '@some/mcp-server'],
  env: { /* 环境变量 */ }
}
```

### 4. 资源处理

MCP 服务器可提供资源供 Agent 访问：

```typescript
// 资源类型
- file:// paths     // 文件资源
- custom:// schemes // 自定义资源
```

## MCP 路由

服务器端提供 MCP 相关路由：

| 路由 | 功能 |
|------|------|
| `/mcp/list` | 列出可用 MCP 服务器 |
| `/mcp/add` | 添加 MCP 服务器 |
| `/mcp/remove` | 移除 MCP 服务器 |
| `/mcp/connect` | 连接 MCP 服务器 |
| `/mcp/tool/*` | MCP 工具调用 |
| `/mcp/resource/*` | MCP 资源访问 |

## 工具集成

MCP 工具与本地工具统一管理：

```typescript
// 工具来源
- Local Tools      // 本地工具 (read, write, bash...)
- MCP Tools        // MCP 服务器工具
- Skill Tools      // 技能插件工具
```

## 配置方式

### 添加 MCP 服务器

```yaml
mcp:
  servers:
    - name: 'filesystem'
      command: 'npx'
      args: ['-y', '@modelcontextprotocol/server-filesystem', '/path/to/dir']
      
    - name: 'github'
      command: 'npx'
      args: ['-y', '@modelcontextprotocol/server-github']
      env:
        GITHUB_TOKEN: '${GITHUB_TOKEN}'
```

### OAuth 配置

```yaml
mcp:
  servers:
    - name: 'some-oauth-server'
      auth:
        type: 'oauth'
        clientId: 'xxx'
        clientSecret: 'xxx'
        authorizationUrl: 'https://auth.example.com/authorize'
        tokenUrl: 'https://auth.example.com/token'
```

## 工作流程

```
1. 配置 MCP 服务器
   ↓
2. OpenCode 启动/连接服务器
   ↓
3. 发现可用工具和资源
   ↓
4. Agent 可使用 MCP 工具
   ↓
5. 工具调用通过 MCP 协议
   ↓
6. 返回结果
```

## 使用场景

### 1. 文件系统访问
```bash
npx -y @modelcontextprotocol/server-filesystem /path/to/dir
```

### 2. GitHub 集成
```bash
npx -y @modelcontextprotocol/server-github
```

### 3. 数据库连接
```bash
npx -y @modelcontextprotocol/server-sql
```

### 4. API 集成
- Slack
- Google Drive
- Notion
- 等等

## 安全考虑

1. **认证**: OAuth 保护敏感服务
2. **权限**: MCP 工具受 OpenCode 权限系统控制
3. **审计**: 所有 MCP 调用都有日志
