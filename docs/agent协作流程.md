# Agent 协作流程

## 一、树状分发模式

任务分配采用**树状分发**策略，层层分散并行处理：

```mermaid
graph TD
    D[Distributor] --> P[Product]
    D --> A[Architect]
    D --> S1[Splitter]
    
    S1 --> S2[Splitter 1]
    S1 --> S3[Splitter 2]
    S1 --> SN[Splitter N]
    
    S2 --> Dev1[Developer 1]
    S2 --> Dev2[Developer 2]
    S3 --> Dev3[Developer 3]
    S3 --> Dev4[Developer 4]
    
    Dev1 -.-> D
    Dev2 -.-> D
    Dev3 -.-> D
    Dev4 -.-> D
```

### 1.1 核心机制

- 任务从 `Distributor` 开始，逐层向下分发
- 每一层可以启动**多个同类 Agent 并行**处理
- 每个 Splitter 可以继续调用子 Splitter，深度根据任务复杂度动态调整
- 叶子节点的任务交给 Developer 并行执行
- 结果逐层汇总回 `Distributor`

### 1.2 分发规则

| 层级 | 分发策略 |
|------|----------|
| 第一层 | Product、Architect、Splitter 可并行启动 |
| 中间层 | 根据任务独立程度，决定是否继续拆分 |
| 叶子层 | 交给 Developer 并行执行 |
| 汇总层 | 等待所有子任务完成后，汇总结果继续上报 |

---

## 二、典型流程

```mermaid
flowchart TB
    D[Distributor]
    
    subgraph Phase1["第一阶段：分析与设计"]
        P[Product]
        A[Architect]
    end
    
    subgraph Phase2["第二阶段：拆分与开发"]
        S1[Splitter]
        S2[Splitter]
        S3[Splitter]
        Dev1[Developer]
        Dev2[Developer]
        Dev3[Developer]
        Dev4[Developer]
    end
    
    subgraph Phase3["第三阶段：审查与文档"]
        R[Reviewer]
        Doc[Documenter]
    end
    
    D --> P
    D --> A
    P --> S1
    A --> S1
    S1 --> S2
    S1 --> S3
    S2 --> Dev1
    S2 --> Dev2
    S3 --> Dev3
    S3 --> Dev4
    
    Dev1 ==> R
    Dev2 ==> R
    Dev3 ==> R
    Dev4 ==> R
    
    R ==> Doc
    Doc ==> D
```

---

## 三、并行与串行

| 阶段 | 模式 | 说明 |
|------|------|------|
| 需求分析 | 串行 | Product 需理解完整需求 |
| 架构设计 | 串行 | Architect 需基于需求设计 |
| 模块拆分 | **并行** | 多个 Splitter 同时拆分 |
| 代码开发 | **并行** | 多个 Developer 同时开发 |
| 代码审查 | **并行** | 多个 Reviewer 同时审查 |
| 文档编写 | **并行** | 与开发并行 |
| 调试测试 | 按需 | Debugger/Tester 按需介入 |

---

## 四、可并行的环节

| 并行组合 | 说明 |
|----------|------|
| `Splitter` + `Documenter` | 拆分模块时并行编写文档 |
| 多个 `Developer` 实例 | 独立模块并行开发 |
| `Developer` + `Tester` | 开发同时编写测试用例 |
| `Reviewer` + `Documenter` | 审查同时更新文档 |
| `Debugger` 修复 + 新任务规划 | 修复旧问题时规划新任务 |
