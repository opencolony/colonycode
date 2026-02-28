# Agent 系统

## 概述

OpenCode 的 Agent 系统是核心功能模块，负责处理用户请求、协调工具执行、管理会话状态等。

## Agent 类型

### 主 Agent

#### 1. build (默认)
- **用途**: 主要的开发工作 Agent
- **权限**: 完全访问权限
- **功能**: 
  - 文件编辑
  - 代码执行
  - 任何工具调用
- **适用场景**: 日常开发任务

#### 2. plan
- **用途**: 代码分析和规划
- **权限**: 受限权限
- **功能**:
  - 默认拒绝文件编辑
  - 执行 bash 命令前需确认
  - 适合探索代码库和规划变更
- **适用场景**: 代码审查、架构分析、计划制定

### 子 Agent

#### 3. general
- **用途**: 通用搜索和多步骤任务
- **模式**: subagent
- **调用方式**: `@general` 在消息中
- **功能**: 
  - 复杂搜索
  - 多步骤研究任务

#### 4. explore
- **用途**: 快速代码探索
- **模式**: subagent
- **功能**:
  - 使用 grep、glob、list、read 工具
  - 快速定位代码

### 内部 Agent

#### 5. compaction
- **用途**: 会话压缩
- **功能**: 压缩历史消息，减少上下文

#### 6. title
- **用途**: 生成会话标题

#### 7. summary
- **用途**: 生成会话摘要

## Agent 定义结构

Agent 在 `src/agent/agent.ts` 中定义，结构如下：

```typescript
{
  name: string,           // Agent 标识符
  description: string,    // 人类可读描述
  mode: 'primary' | 'subagent' | 'all',  // 运行模式
  permission: Permission, // 权限规则
  model?: ModelConfig,     // 自定义模型配置
  prompt?: string,        // 自定义系统提示
  temperature?: number,  // 采样温度
  topP?: number,          // Top-P 采样
  options?: object        // 其他配置
}
```

## 权限系统

### 权限规则 (位于 `src/permission/next.ts`)

提供细粒度的操作控制：

| 权限类型 | 控制内容 |
|----------|----------|
| file.read | 文件读取 |
| file.edit | 文件编辑 |
| file.write | 文件写入 |
| bash | Bash 命令执行 |
| directory | 目录访问 |
| grep | 内容搜索 |
| glob | 文件搜索 |
| webfetch | 网页获取 |
| websearch | 网页搜索 |
| doom_loop |  doom 循环 |
| plan_enter | 进入计划模式 |
| plan_exit | 退出计划模式 |

### Plan Agent 权限示例

```typescript
permission: {
  allow: [],    // 默认拒绝所有
  deny: [
    'file.edit',  // 拒绝文件编辑
    'file.write', // 拒绝文件写入
  ],
  bash: 'ask',  // bash 需要询问
}
```

## Agent 交互流程

```
1. 用户输入消息
   ↓
2. 消息路由到对应 Agent
   ↓
3. 检查权限
   ↓
4. 构建上下文（系统提示 + 历史消息）
   ↓
5. 调用 AI Provider
   ↓
6. 解析 AI 响应（工具调用或文本）
   ↓
7. 执行工具（如果有）
   ↓
8. 将结果返回给 AI
   ↓
9. 重复直到完成
   ↓
10. 输出最终响应
```

## 消息处理

### 会话管理

- 消息历史维护
- 上下文压缩
- 消息摘要生成

### 消息流程

1. **接收**: 接收用户消息
2. **路由**: 根据 Agent 类型分发
3. **处理**: 调用 AI 模型
4. **工具执行**: 执行工具调用
5. **响应**: 流式输出结果

## Agent 配置

### 系统提示定制

每个 Agent 可自定义系统提示，定义其行为和职责。

### 模型配置

可针对不同 Agent 配置不同模型：

```typescript
{
  name: 'build',
  model: {
    provider: 'anthropic',
    model: 'claude-sonnet-4-20250514',
  },
  temperature: 0.7,
}
```

### 切换 Agent

在 TUI 中使用 `Tab` 键切换主 Agent。
