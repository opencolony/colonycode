# Agent 人类介入

## 一、介入时机

| 环节 | 介入时机 | 介入内容 |
|------|----------|----------|
| **需求确认** | Product 分析需求后 | 确认需求理解是否正确 |
| **方案确认** | Architect 设计方案后 | 确认技术选型和架构 |
| **代码审查** | Reviewer 审查后 | 确认是否接受审查意见 |
| **功能验收** | 开发完成后 | 确认功能是否符合预期 |
| **阻塞决策** | 任务遇到困难时 | 决策如何继续 |

**关键点**：`Distributor` 作为协调者，判断何时需要人类介入

---

## 二、树状交互界面

每个 Agent 节点在页面上展示为**树状结构**，支持交互：

```mermaid
graph TD
    D[Distributor<br/>等待确认]
    D -->|"[继续]"| P[Product<br/>已完成]
    D -->|"[继续]"| A[Architect<br/>待确认]
    D -->|"[继续]"| S1[Splitter<br/>执行中]
    
    S1 --> S2[Splitter<br/>待确认]
    S1 --> S3[Splitter<br/>执行中]
    S3 --> Dev[Developer<br/>执行中]
    
    classDef pending fill:#ffd700,stroke:#333
    classDef running fill:#3498db,stroke:#333,color:#fff
    classDef done fill:#2ecc71,stroke:#333
    
    class D pending
    class P done
    class A pending
    class S1 running
    class S2 pending
    class S3 running
    class Dev running
```

**节点状态颜色**：
- 🟡 黄色：待确认
- 🔵 蓝色：执行中
- 🟢 绿色：已完成

---

## 三、节点交互操作

| 操作 | 说明 |
|------|------|
| **查看详情** | 查看 Agent 的输入、输出、思考过程 |
| **确认通过** | 同意当前节点的结果，继续下游任务 |
| **修改重试** | 修改输入参数，让 Agent 重新执行 |
| **拒绝终止** | 拒绝当前结果，终止整个任务链 |
| **中断等待** | 暂停当前节点，等待进一步指令 |
| **查看日志** | 查看 Agent 执行过程中的详细日志 |

---

## 四、状态可视化

每个节点显示状态：

| 状态 | 颜色 | 说明 |
|------|------|------|
| `等待中` | 灰色 | 等待前置任务完成 |
| `执行中` | 蓝色 | Agent 正在处理 |
| `待确认` | 黄色 | 等待人类确认 |
| `已完成` | 绿色 | 已确认通过 |
| `已拒绝` | 红色 | 被人类拒绝 |
| `已失败` | 红色 | 执行失败 |
