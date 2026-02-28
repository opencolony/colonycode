# LSP 支持

## 概述

OpenCode 内置 Language Server Protocol (LSP) 支持，提供开箱即用的代码补全、诊断、定义跳转等功能。

## LSP 架构

```
┌─────────────────┐      LSP       ┌─────────────────┐
│   OpenCode      │◄──────────────►│   LSP Server    │
│   (LSP Client)  │                │ (Language       │
│                 │                │  Server)        │
└─────────────────┘                └─────────────────┘
```

## 核心组件

### 1. LSP Client (`src/lsp/client.ts`)

与 LSP 服务器通信的客户端：

```typescript
// 功能
- 启动/停止 LSP 服务器
- 发送请求
- 处理响应
- 管理语言检测
```

### 2. LSP Server (`src/lsp/server.ts`)

OpenCode 实现的 LSP 服务器，为编辑器提供功能：

```typescript
// 功能
- 实现 LSP 协议
- 提供代码补全
- 提供诊断信息
- 提供定义跳转
```

### 3. Language Detection (`src/lsp/language.ts`)

自动检测编程语言：

```typescript
// 功能
- 文件扩展名检测
- 文件内容检测
- shebang 检测
```

### 4. Index (`src/lsp/index.ts`)

完整的 LSP 功能索引。

## 支持的功能

### 代码补全 (Completions)

- 基于 LSP 的智能补全
- 代码片段支持
- 上下文感知

### 诊断 (Diagnostics)

- 语法错误
- 类型错误
- lint 问题

### 定义跳转 (Goto Definition)

- 跳转到定义位置
- 类型定义跳转

### 悬停信息 (Hover)

- 类型信息
- 文档注释

### 文档高亮 (Document Highlights)

- 变量引用高亮
- 符号引用高亮

### 符号搜索 (Document Symbols)

- 类、函数、变量列表
- 大纲视图

## 语言检测

### 自动检测方式

1. **文件扩展名**
   - `.ts` → TypeScript
   - `.js` → JavaScript
   - `.py` → Python
   - 等等...

2. **文件内容**
   - shebang 检测
   - 文件头检测

3. **MIME 类型**

### 支持的语言

LSP 功能取决于安装的 LSP 服务器：

| 语言 | LSP Server |
|------|------------|
| TypeScript/JavaScript | typescript-language-server |
| Python | pyright |
| Rust | rust-analyzer |
| Go | gopls |
| Java | jdtls |
| C/C++ | clangd |
| 等等 | 各种 LSP 服务器 |

## 配置使用

### 自动启动

OpenCode 会自动检测并启动相应的 LSP 服务器。

### 手动配置

可通过配置文件指定 LSP 服务器：

```yaml
lsp:
  servers:
    typescript:
      command: 'typescript-language-server'
      args: ['--stdio']
    python:
      command: 'pyright-langserver'
      args: ['--stdio']
```

## 工具集成

LSP 功能通过 `lsp` 工具暴露给 Agent：

```typescript
const lspTool = Tool.define({
  name: 'lsp',
  description: 'Use LSP for code intelligence',
  // 各种 LSP 操作
})
```

## 工作流程

```
1. Agent 需要代码补全
   ↓
2. 发送补全请求到 LSP Client
   ↓
3. LSP Client 转发到 LSP Server
   ↓
4. LSP Server 处理请求
   ↓
5. 返回补全结果
   ↓
6. 显示给用户
```

## 优势

1. **开箱即用**: 无需额外配置
2. **统一接口**: 标准化语言服务
3. **多语言支持**: 支持各种编程语言
4. **智能感知**: 上下文感知的代码辅助
