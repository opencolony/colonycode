# Mermaid 测试

## 流程图

```mermaid
flowchart LR
    A[开始] --> B{判断}
    B -->|是| C[处理]
    B -->|否| D[结束]
```

## 时序图

```mermaid
sequenceDiagram
    participant A as 用户
    participant B as 系统
    A->>B: 请求
    B-->>A: 响应
```

## 甘特图

```mermaid
gantt
    title 项目进度
    section 阶段一
    任务1: 2024-01-01, 7d
    任务2: 7d
```