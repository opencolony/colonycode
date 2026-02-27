import{_ as t,o as n,c as s,ae as e}from"./chunks/framework.BvHJbMD4.js";const b=JSON.parse('{"title":"Agent 协作流程","description":"","frontmatter":{},"headers":[],"relativePath":"agent协作流程.md","filePath":"agent协作流程.md"}'),p={name:"agent协作流程.md"};function d(l,a,r,i,o,c){return n(),s("div",null,[...a[0]||(a[0]=[e(`<h1 id="agent-协作流程" tabindex="-1">Agent 协作流程 <a class="header-anchor" href="#agent-协作流程" aria-label="Permalink to &quot;Agent 协作流程&quot;">​</a></h1><h2 id="一、树状分发模式" tabindex="-1">一、树状分发模式 <a class="header-anchor" href="#一、树状分发模式" aria-label="Permalink to &quot;一、树状分发模式&quot;">​</a></h2><p>任务分配采用<strong>树状分发</strong>策略，层层分散并行处理：</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>                        Distributor</span></span>
<span class="line"><span>                           │</span></span>
<span class="line"><span>              ┌────────────┼────────────┐</span></span>
<span class="line"><span>              │            │            │</span></span>
<span class="line"><span>           Product     Architect      Splitter</span></span>
<span class="line"><span>              │            │            │</span></span>
<span class="line"><span>        ┌─────┴─────┐  ┌───┴───┐   ┌───┴───┐</span></span>
<span class="line"><span>        │            │  │       │   │       │</span></span>
<span class="line"><span>     Splitter1   Splitter2  ... SplitterN</span></span>
<span class="line"><span>        │            │</span></span>
<span class="line"><span>     ┌──┴──┐      ┌──┴──┐</span></span>
<span class="line"><span>     │     │      │     │</span></span>
<span class="line"><span>  Dev1  Dev2  Dev3  Dev4  ... (并行开发)</span></span></code></pre></div><h3 id="_1-1-核心机制" tabindex="-1">1.1 核心机制 <a class="header-anchor" href="#_1-1-核心机制" aria-label="Permalink to &quot;1.1 核心机制&quot;">​</a></h3><ul><li>任务从 <code>Distributor</code> 开始，逐层向下分发</li><li>每一层可以启动<strong>多个同类 Agent 并行</strong>处理</li><li>每个 Splitter 可以继续调用子 Splitter，深度根据任务复杂度动态调整</li><li>叶子节点的任务交给 Developer 并行执行</li><li>结果逐层汇总回 <code>Distributor</code></li></ul><h3 id="_1-2-分发规则" tabindex="-1">1.2 分发规则 <a class="header-anchor" href="#_1-2-分发规则" aria-label="Permalink to &quot;1.2 分发规则&quot;">​</a></h3><table tabindex="0"><thead><tr><th>层级</th><th>分发策略</th></tr></thead><tbody><tr><td>第一层</td><td>Product、Architect、Splitter 可并行启动</td></tr><tr><td>中间层</td><td>根据任务独立程度，决定是否继续拆分</td></tr><tr><td>叶子层</td><td>交给 Developer 并行执行</td></tr><tr><td>汇总层</td><td>等待所有子任务完成后，汇总结果继续上报</td></tr></tbody></table><hr><h2 id="二、典型流程" tabindex="-1">二、典型流程 <a class="header-anchor" href="#二、典型流程" aria-label="Permalink to &quot;二、典型流程&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Distributor</span></span>
<span class="line"><span>    │</span></span>
<span class="line"><span>    ├─→ Product (需求分析)</span></span>
<span class="line"><span>    │       │</span></span>
<span class="line"><span>    ├─→ Architect (架构设计)</span></span>
<span class="line"><span>    │       │</span></span>
<span class="line"><span>    └─→ Splitter (树状拆分)</span></span>
<span class="line"><span>            │</span></span>
<span class="line"><span>      ┌─────┴─────┐</span></span>
<span class="line"><span>      │            │</span></span>
<span class="line"><span>  Splitter1   Splitter2   ... SplitterN (并行)</span></span>
<span class="line"><span>      │            │</span></span>
<span class="line"><span>   ┌──┴──┐      ┌──┴──┐</span></span>
<span class="line"><span>   │     │      │     │</span></span>
<span class="line"><span>Dev1  Dev2  Dev3  Dev4   ... DevM (并行)</span></span>
<span class="line"><span>   │     │      │     │</span></span>
<span class="line"><span>   └─────┴──────┴─────┘</span></span>
<span class="line"><span>          ↓</span></span>
<span class="line"><span>   Reviewer (并行审查)</span></span>
<span class="line"><span>          ↓</span></span>
<span class="line"><span>   Documenter (并行文档)</span></span>
<span class="line"><span>          ↓</span></span>
<span class="line"><span>      Distributor</span></span></code></pre></div><hr><h2 id="三、并行与串行" tabindex="-1">三、并行与串行 <a class="header-anchor" href="#三、并行与串行" aria-label="Permalink to &quot;三、并行与串行&quot;">​</a></h2><table tabindex="0"><thead><tr><th>阶段</th><th>模式</th><th>说明</th></tr></thead><tbody><tr><td>需求分析</td><td>串行</td><td>Product 需理解完整需求</td></tr><tr><td>架构设计</td><td>串行</td><td>Architect 需基于需求设计</td></tr><tr><td>模块拆分</td><td><strong>并行</strong></td><td>多个 Splitter 同时拆分</td></tr><tr><td>代码开发</td><td><strong>并行</strong></td><td>多个 Developer 同时开发</td></tr><tr><td>代码审查</td><td><strong>并行</strong></td><td>多个 Reviewer 同时审查</td></tr><tr><td>文档编写</td><td><strong>并行</strong></td><td>与开发并行</td></tr><tr><td>调试测试</td><td>按需</td><td>Debugger/Tester 按需介入</td></tr></tbody></table><hr><h2 id="四、可并行的环节" tabindex="-1">四、可并行的环节 <a class="header-anchor" href="#四、可并行的环节" aria-label="Permalink to &quot;四、可并行的环节&quot;">​</a></h2><table tabindex="0"><thead><tr><th>并行组合</th><th>说明</th></tr></thead><tbody><tr><td><code>Splitter</code> + <code>Documenter</code></td><td>拆分模块时并行编写文档</td></tr><tr><td>多个 <code>Developer</code> 实例</td><td>独立模块并行开发</td></tr><tr><td><code>Developer</code> + <code>Tester</code></td><td>开发同时编写测试用例</td></tr><tr><td><code>Reviewer</code> + <code>Documenter</code></td><td>审查同时更新文档</td></tr><tr><td><code>Debugger</code> 修复 + 新任务规划</td><td>修复旧问题时规划新任务</td></tr></tbody></table>`,17)])])}const u=t(p,[["render",d]]);export{b as __pageData,u as default};
