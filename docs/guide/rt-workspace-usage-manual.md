# RT Workspace Usage Manual

> 更新日期：2026-12-16

## 一、怎么开始（先看这里）

**有新任务？统一 @ View Manager，剩下的交给团队自动推进。**

三步上手：

1. **提需求**：@ View Manager，一句话描述任务。

   ```
   示例：@View Manager 修复订单列表保存后不刷新的 bug
   示例：@View Manager 给报价单加一个审批流程
   示例：@View Manager 研究一下 SPBE 模块的性能瓶颈，给个优化方案
   ```

   （可带 `[CR]`/`[Bug]`/`[Refactor]` 前缀，不带也能自动识别类型。）

2. **自动分派**：Manager 判断任务类型，自动分派到对应小队。
3. **自动推进**：小队内各角色自动协作，你只需在 3 个人工节点介入（见 §七）。

### 任务命名规范（建议，不强制）

格式：`[类型] ITCM-12345678 Issue name`

示例：`[Bug] ITCM-1878013 Error Repair Timesheet`

- `[类型]`：如 `[CR]` / `[Bug]` / `[Refactor]`。
- `ITCM-12345678`：ITCM 编号（有就带）。
- `Issue name`：一句话描述。

### 任务举例（供参考，不限这几类）

| 你的描述 | 团队怎么处理 |
|---|---|
| 「这个字段什么意思」 | 直接回答，不触发小队 |
| 「研究下这模块，给个优化方案」 | 进 View Support Squad，只读出报告、不改码 |
| 「修复这个 bug」「开发这个功能」 | 进 CR / Bug / Refactor 小队 |

> 任务类型不限上面几种，View Manager 会根据你的描述灵活判断、分派到最合适的地方。

> **View Support Squad 是「兜底小队」**：不仅做调研分析，还处理日常杂项任务（小改动、数据修复、查询等）。凡是不属于 CR / Bug / Refactor 的任务，都落在这里。

---

## 二、团队总览

「**一个入口 + 四个小队 + 十一个角色 agent**」的 AI 开发协作体系。

```mermaid
flowchart LR
  U[用户] --> M[View Manager 任务分派]
  M --> CR[View CR Squad]
  M --> BUG[View Bug Fix Squad]
  M --> REF[View Refactor Squad]
  M --> GEN[View Support Squad]
```

核心原则：
- **Agent 独立复用**：11 个角色 agent 按需组合进不同小队，工作流写在小队指令里。
- **Manager 自主推进**：除 3 个人工节点外全程自动，减少人工干预。

## 三、Agent 角色体系

| 角色 | Agent | 模型 | 职责 | 技能数 |
|---|---|---|---|---|
| 总管（入口） | View Manager | Pro | 任务分派、编排、门禁复核、统一发验收 | 11 |
| UI 设计 | View UI Designer | Pro | 视觉/UX 设计决策，产出 UI 规范 | 7 |
| openspec 专员 | View OpenSpec | Pro | 全权负责 openspec（proposal→archive） | 35 |
| 开发 ×5 | View Developer Minerva / Apollo / Vulcan / Janus / Mercury | Flash | 后端+前端实现、SQL、缺陷修复 | 32 |
| 测试 | View QA | Flash | 测试执行与回归 | 10 |
| 审查 | View Reviewer | Pro | 独立代码审查 | 9 |

模型原则：**思考密集型用 Pro（总管/UI/OpenSpec/审查），执行密集型用 Flash（开发/测试）**。

## 四、小队工作流与角色分配

> 同一批角色 agent 按需组合进不同小队，各队只留工作流真正需要的角色。

| 小队 | 成员 | 工作流 | 为什么这样分配 |
|---|---|---|---|
| View CR Squad | 10 | openspec 六阶段（需求→设计→实现→测试→验收→归档） | 走 openspec，故配 OpenSpec 专员 |
| View Bug Fix Squad | 8 | Bug 九阶段（复现→根因→修复→自测→审查→回归→验收） | 不走 openspec，只留开发+测试+审查 |
| View Refactor Squad | 9 | 迁移（分析→迁移→parity 测试→审查→验收） | 要前端+后端，配 UI+开发 |
| View Support Squad | 9 | 日常/调研/兜底（轻量流程） | 兜底任务杂，留完整角色集 |

> 注意：openspec 流程仅用于 View 项目；非 View 项目的 CR 不走 openspec（走轻量开发流程）。

## 五、任务全流程

```mermaid
flowchart TD
  A[用户 at View Manager] --> B{判断意图}
  B -->|简单提问| C[直接回答]
  B -->|调研分析| C2[View Support Squad 只读出报告]
  B -->|明确开发| D[任务分派]
  D --> E{类型判断}
  E -->|CR| F[View CR Squad]
  E -->|Bug| G[View Bug Fix Squad]
  E -->|Refactor| H[View Refactor Squad]
  F --> J[自动协作推进]
  G --> J
  H --> J
  J --> K{3 个人工节点}
  K -->|MRPR 合并| L[人工]
  K -->|DB 删除| L
  K -->|最终验收| M[at 对应的人]
  M --> N[归档 知识沉淀]
```

分步：
1. 用户 @ View Manager 提需求。
2. Manager 判断意图（提问/调研/开发三类）→ 分派到对应小队。
3. 小队内各角色自动协作：openspec 专员写文档、Developer 写代码、QA 测试、Reviewer 审查。
4. 仅 3 个人工节点（§七）@ 对应的人。
5. 验收通过 → 归档 → 知识沉淀。

## 六、⭐ 增强功能（亮点）

### 6.1 Git 版本记录

- commit + push 后，提交记录自动同步到 issue 描述。
- **按仓库分组**（view / ai-asset / auto-testing 等），不混。
- 表格：分支、版本号（commit SHA）、描述、时间 + 去重文件列表。

**示例**（一个 CR 同时改了 view 和 ai-asset 两个仓库）：

```markdown
## Git 提交

### view
| 分支 | 版本号 | 描述 | 时间 |
|------|--------|------|------|
| feature/ITCM-123-xxx | a1b2c3d | 修复订单保存不刷新 | 2026-12-16 10:00 |

修改文件（去重）：
- web/modules/order/order.php
- web/modules/order/order.js

### ai-asset
| 分支 | 版本号 | 描述 | 时间 |
|------|--------|------|------|
| main | e4f5g6h | 更新 proposal 与 specs | 2026-12-16 11:00 |

修改文件（去重）：
- openspec/changes/ITCM-123/proposal.md
- openspec/changes/ITCM-123/specs/order/spec.md
```

### 6.2 知识沉淀

- 任务完成后，业务点/逻辑自动整理到 Multica docs，**按模块分类**。
- 模块找不到时参照代码仓库模块映射，但**绝不写代码仓库**。
- 更新后通知用户 + 附文档地址。

**示例**：修复了订单模块的 bug 后，把「订单保存的触发条件」这条业务逻辑补充到 `Service Sales` 模块的文档里，并在 issue 评论提示：

```
知识库已更新：订单保存逻辑已补充到 [Service Sales](mention://doc/<id>)
```

### 6.3 openspec 附件预览

- 所有 openspec 文件（proposal/specs/design/tasks/FS/TC/TS/SQL）上传为 issue 附件，直接预览。

### 6.4 预览站管理

- `view-wt up` 建站，验收通过后 `view-wt down` 清理，避免堆积。

### 6.5 监控告警

- 每日扫 blocked / in_review 卡住超 24h 的 issue，自动 @ 对应的人。

## 七、你只需关注 3 件事（人工节点）

| 节点 | 说明 |
|---|---|
| 🔴 MR/PR 创建、批准、合并 | 账号权限操作，Agent 无权限 |
| 🔴 数据库删除类操作 | 危险操作，须确认 |
| 🔴 最终交付验收 | @ Assign Responsible Person 确认 |

其余（分派、需求分析、设计、实现、测试、审查、预览、归档、知识沉淀）**全自动**。

## 八、知识库（Multica Docs）

- 位置：Multica 工作区文档（`multica doc`），**不是代码仓库**。
- 模块文件夹：`Service Sales`、`Sivi Bot` 等。

## 九、技能体系（关键）

| 技能 | 用途 |
|---|---|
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

## 十、约定与红线

- **密码红线**：验收评论不得输出密码（即使是测试账号）。
- **提交语义**：用户说「提交」= commit + push。
- **@ 兜底**：找不到对应的人（查 ITCM 映射文档），@ issue 创建人。
- **人工 3 节点**：只有 MR/PR、DB 删除、最终验收需要人。
