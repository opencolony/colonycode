# Agent 协作流程

## 一、树状分发模式

任务分配采用**树状分发**策略，层层分散并行处理：

```
                        Distributor
                           │
              ┌────────────┼────────────┐
              │            │            │
           Product     Architect      Splitter
              │            │            │
        ┌─────┴─────┐  ┌───┴───┐   ┌───┴───┐
        │            │  │       │   │       │
     Splitter1   Splitter2  ... SplitterN
        │            │
     ┌──┴──┐      ┌──┴──┐
     │     │      │     │
  Dev1  Dev2  Dev3  Dev4  ... (并行开发)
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

```
Distributor
    │
    ├─→ Product (需求分析)
    │       │
    ├─→ Architect (架构设计)
    │       │
    └─→ Splitter (树状拆分)
            │
      ┌─────┴─────┐
      │            │
  Splitter1   Splitter2   ... SplitterN (并行)
      │            │
   ┌──┴──┐      ┌──┴──┐
   │     │      │     │
Dev1  Dev2  Dev3  Dev4   ... DevM (并行)
   │     │      │     │
   └─────┴──────┴─────┘
          ↓
   Reviewer (并行审查)
          ↓
   Documenter (并行文档)
          ↓
      Distributor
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
