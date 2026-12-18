# RT Workspace 使用手册

<div class="manual-highlight">
  <p><strong>最省心的用法：全程只需 @ View Manager</strong></p>
  <p>不用找人、不用拆任务、不用写模板——一句话交给 View Manager，后续全自动推进，你只需在 3 个人工节点确认。</p>
</div>

## 一、快速开始

1. **提需求**：@ View Manager，一句话描述任务。

   ```text
   示例：@View Manager 修复订单列表保存后不刷新的 bug
   示例：@View Manager 给报价单加一个审批流程
   示例：@View Manager 研究一下 SPBE 模块的性能瓶颈，给个优化方案
   ```

   可带 `[CR]` / `[Bug]` / `[Refactor]` 前缀，不带也会自动识别类型。

2. **自动分派**：Manager 判断任务类型，分派到对应小队。
3. **自动推进**：小队内自动协作，你只需关注 3 个人工节点。

**任务命名（建议）**：`[类型] ITCM-12345678 Issue name`

示例：`[Bug] ITCM-1878013 Error Repair Timesheet`

| 你的描述 | 团队怎么处理 |
| --- | --- |
| 「这个字段什么意思」 | 直接回答，不触发小队 |
| 「研究下这模块，给个优化方案」 | 进入 View Support Squad，只读出报告、不改代码 |
| 「修复这个 bug」「开发这个功能」 | 进入 CR / Bug / Refactor 小队 |

**View Support Squad 是兜底小队**：调研分析、小改动、数据修复、查询等不属于 CR / Bug / Refactor 的任务，都会落到这里。任务类型不限于以上几种，View Manager 会灵活判断。

## 二、团队与角色

「**一个入口 + 四个小队 + 多角色 Agent**」。

```mermaid
flowchart LR
  U[用户] --> M[View Manager 任务分派]
  M --> CR[View CR Squad]
  M --> BUG[View Bug Fix Squad]
  M --> REF[View Refactor Squad]
  M --> GEN[View Support Squad]
```

| 角色 | Agent | 模型 | 职责 | 技能数 |
| --- | --- | --- | --- | --- |
| 总管（入口） | View Manager | Pro | 任务分派、编排、门禁复核、统一发验收 | 11 |
| UI 设计 | View UI Designer | Pro | 视觉/UX 设计决策，产出 UI 规范 | 7 |
| openspec 专员 | View OpenSpec | Pro | 全权负责 openspec（proposal → archive） | 35 |
| 开发 ×5 | View Developer Minerva / Apollo / Vulcan / Janus / Mercury | Flash | 后端 + 前端实现、SQL、缺陷修复 | 32 |
| 测试 | View QA | Flash | 测试执行与回归 | 10 |
| 审查 | View Reviewer | Pro | 独立代码审查 | 9 |

模型原则：**思考密集型用 Pro（总管 / UI / OpenSpec / 审查），执行密集型用 Flash（开发 / 测试）**。

| 小队 | 成员 | 工作流 |
| --- | --- | --- |
| View CR Squad | 10 | openspec 六阶段：需求 → 设计 → 实现 → 测试 → 验收 → 归档 |
| View Bug Fix Squad | 8 | Bug 九阶段：复现 → 根因 → 修复 → 自测 → 审查 → 回归 → 验收 |
| View Refactor Squad | 9 | 迁移：分析 → 迁移 → parity 测试 → 审查 → 验收 |
| View Support Squad | 9 | 日常 / 调研 / 兜底，轻量流程 |

> openspec 流程仅用于 View 项目；非 View 项目的 CR 走轻量开发流程。

## 三、任务流程

```mermaid
flowchart TD
  A[用户 @ View Manager] --> B{判断意图}
  B -->|提问| C[直接回答]
  B -->|调研 / 日常杂项| GEN[View Support Squad]
  B -->|明确开发| D[分派小队]
  D -->|CR / Bug / Refactor| J[自动协作推进]
  D -->|其他| GEN
  J --> K{3 个人工节点}
  K --> L[人工确认]
  L --> N[归档 + 知识沉淀]
```

**流程说明：**

| 阶段 | 负责者 | 说明 |
| --- | --- | --- |
| 1. 提交需求 | 用户 | @ View Manager，一句话描述任务 |
| 2. 意图判断 | View Manager | 简单问题直接回答；调研 / 杂项进入 Support Squad；开发任务按类型分派 |
| 3. 方案与拆解 | OpenSpec / 对应小队 | CR 走 openspec 六阶段；Bug / Refactor / Support 按各自流程推进 |
| 4. 开发与验证 | Developer / QA / Reviewer | 实现功能或修复缺陷，完成测试与独立审查 |
| 5. 人工节点 | 用户 / 相关负责人 | 仅在 MR/PR、数据库删除、最终验收时介入 |
| 6. 收尾 | 小队自动完成 | 归档、预览站清理、Git 记录同步、知识沉淀 |

**你只需关注 3 件事：**

| 人工节点 | 说明 |
| --- | --- |
| 🔴 MR/PR 创建、批准、合并 | 账号权限操作，Agent 无权限 |
| 🔴 数据库删除类操作 | 危险操作，必须确认 |
| 🔴 最终交付验收 | @ Assign Responsible Person 确认 |

其余环节（分派、需求分析、设计、实现、测试、审查、预览、归档、知识沉淀）全部自动完成。

## 四、增强功能

### Git 版本记录

commit + push 后，提交记录自动同步到 issue 描述，并按仓库分组（view / ai-asset / auto-testing 等）。

**示例**（一个 CR 同时改了 view 和 ai-asset 两个仓库）：

::: info Git 提交

**view**

| 分支 | 版本号 | 描述 | 时间 |
| --- | --- | --- | --- |
| feature/ITCM-123-xxx | `a1b2c3d` | 修复订单保存不刷新 | 2026-12-16 10:00 |

修改文件：

- `web/modules/order/order.php`
- `web/modules/order/order.js`

**ai-asset**

| 分支 | 版本号 | 描述 | 时间 |
| --- | --- | --- | --- |
| main | `e4f5g6h` | 更新 proposal 与 specs | 2026-12-16 11:00 |

修改文件：

- `openspec/changes/ITCM-123/proposal.md`
- `openspec/changes/ITCM-123/specs/order/spec.md`

:::

### 知识沉淀

任务完成后，业务点 / 逻辑会自动整理到 Multica docs，并按模块分类。找不到对应模块时，会参照代码仓库的模块映射，但不会写入代码仓库；更新后会通知用户并附上文档地址。

示例：修复订单模块 bug 后，将「订单保存的触发条件」补充到 `Service Sales` 模块文档中。

### openspec 附件预览

proposal / specs / design / tasks / FS / TC / TS / SQL 等 openspec 文件会自动上传为 issue 附件，可直接在线预览。

### 预览站管理

使用 `view-wt up` 创建预览站，验收通过后执行 `view-wt down` 清理，避免站点堆积。

### 监控告警

每天扫描处于 blocked / in_review 且卡住超过 24 小时的 issue，自动 @ 对应的人跟进。

## 五、技能

| 技能 | 用途 |
| --- | --- |
| `ai-asset-git-conventions` | AI Asset / OpenSpec 仓库 git 规范 |
| `view-git-conventions` | View 仓库 git 规范 |
| `air-git-workflow` | AIR 仓库 git 操作规范 |
| `view-ui-design` | UI 设计规范（主题色、克制） |
| `playwright-testcase-authoring` | Playwright 测试脚本编写 |
| `autotest-phpunit` | PHPUnit 自动化测试 |
| `behat-to-playwright` | Behat 转 Playwright 测试 |
| `view-db-change-sql-guide` | 数据库变更 SQL 规范 |
| `tke-mongodb-log-search` | MongoDB 日志查询 |
| `view-site-preview` | 开发预览站点搭建 |
| `view-site-testing` | 站点浏览器测试 |
| `get-itcm-info` | ITCM 信息查询 |
| `bind-project-resource` | 绑定项目资源路径 |
| `baseline-change-replay` | 把多次改动整理成一个干净版本。使用示例：把这 5 个版本合并成一个最终版本。 |

## 六、MCP 清单

| MCP | 用途 |
| --- | --- |
| `playwright` | 浏览器自动化，用于页面访问、UI 测试、元素操作与截图 |
| `local_db_hk` | 只读查询香港库 `tkhk` 的 MySQL 数据，支持查看库表结构和只读查询 |
| `local_db_china` | 只读查询中国库 `tkchina` 的 MySQL 数据，支持查看库表结构和只读查询 |
| `local_db_global` | 只读查询全球库 `tkglobal` 的 MySQL 数据，支持查看库表结构和只读查询 |
| `agentmemory` | 项目记忆，用于保存和检索历史决策、结论、根因与经验 |
| `itcm_server` | 查询 ITCM 工单/需求信息，并下载 ITCM 附件 |

## 七、约定与红线

- **密码红线**：验收评论不得输出密码（即使是测试账号）。
- **提交语义**：用户说「提交」= commit + push。
- **@ 兜底**：找不到对应的人（先查 ITCM 映射文档）时，@ issue 创建人。
- **人工 3 节点**：只有 MR/PR、数据库删除、最终验收需要人。
