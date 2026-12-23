<script setup>
const icons = {
  view: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/><path d="M8 14l2 2-2 2"/><path d="M13 18h3"/></svg>',
  container: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5"/><path d="M12 12v9"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9l-3 3 3 3"/><path d="M16 9l3 3-3 3"/><path d="M13 6l-2 12"/></svg>',
  runtime: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg>',
  squad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 5v3"/><circle cx="12" cy="4" r="1"/><path d="M9 13v1M15 13v1M9 17h6"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5c3 .3 5 2.4 5 5.5"/></svg>',
  preview: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M8 10h8M8 13h5"/></svg>',
  plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5M15 3v5"/><path d="M6 8h12v3a6 6 0 0 1-12 0V8z"/><path d="M12 17v4"/></svg>',
}

const quickLinks = [
  {
    title: '搭建 View 环境',
    desc: '本地预览环境，开箱即用',
    link: '/view/',
    icon: icons.view,
    tone: 'teal',
  },
  {
    title: '搭建 Multica 环境',
    desc: '运行 Agent 任务的基础环境',
    link: '/guide/env',
    icon: icons.container,
    tone: 'sky',
  },
  {
    title: '配置 OpenCode',
    desc: '模型服务与 MCP 配置',
    link: '/guide/opencode',
    icon: icons.code,
    tone: 'lime',
  },
  {
    title: '添加 Runtime',
    desc: '把容器连接到 Multica',
    link: '/guide/multica-setup',
    icon: icons.runtime,
    tone: 'coral',
  },
  {
    title: 'Agent 小队',
    desc: '多角色 Agent 协作流程',
    link: '/guide/squads',
    icon: icons.squad,
    tone: 'violet',
  },
  {
    title: 'RT Workspace 使用手册',
    desc: '任务流程、角色与技能说明',
    link: '/guide/rt-workspace-usage-manual',
    icon: icons.book,
    tone: 'teal',
  },
]

const capabilities = [
  {
    title: '开箱即用',
    desc: '镜像集成 PHP 8.4、Node 24、Multica 与 OpenCode，宿主机只需 Docker。',
    icon: icons.spark,
    tone: 'teal',
  },
  {
    title: 'Agent 小队',
    desc: '多角色 Agent 自动协作，从需求、实现、测试到验收全流程推进。',
    icon: icons.users,
    tone: 'violet',
  },
  {
    title: '本地预览',
    desc: '零改动挂载 View 仓库，自动生成预览站点，随时查看效果。',
    icon: icons.preview,
    tone: 'coral',
  },
  {
    title: 'MCP 扩展',
    desc: '按需接入浏览器、数据库、项目记忆等 MCP 能力。',
    icon: icons.plug,
    tone: 'sky',
  },
]

const flow = [
  'Docker Compose',
  'View 环境',
  'Multica Runtime',
  'OpenCode Agent',
  '预览站点',
]
</script>

<template>
  <div class="home-showcase">
    <section class="hs-section hs-quick">
      <div class="hs-container">
        <div class="hs-heading">
          <span class="hs-eyebrow">Quick Start</span>
          <h2>快速开始</h2>
          <p>按你的目标，直接进入对应文档。</p>
        </div>

        <div class="hs-quick-grid">
          <a v-for="item in quickLinks" :key="item.link" class="hs-quick-card" :href="item.link">
            <span class="hs-icon" :class="`hs-tone--${item.tone}`" v-html="item.icon" />
            <span class="hs-quick-text">
              <strong>{{ item.title }}</strong>
              <small>{{ item.desc }}</small>
            </span>
            <span class="hs-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>

    <section class="hs-section hs-capabilities">
      <div class="hs-container">
        <div class="hs-heading">
          <span class="hs-eyebrow">Why DevKit</span>
          <h2>核心能力</h2>
          <p>把开发环境和 Agent 协作装进一套容器。</p>
        </div>

        <div class="hs-cap-grid">
          <article v-for="item in capabilities" :key="item.title" class="hs-cap-card">
            <span class="hs-icon hs-icon--lg" :class="`hs-tone--${item.tone}`" v-html="item.icon" />
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="hs-section hs-flow-section">
      <div class="hs-container">
        <div class="hs-flow">
          <template v-for="(step, index) in flow" :key="step">
            <span class="hs-flow-node">{{ step }}</span>
            <span v-if="index < flow.length - 1" class="hs-flow-arrow" aria-hidden="true">→</span>
          </template>
        </div>
      </div>
    </section>

    <section class="hs-section hs-cta-section">
      <div class="hs-container">
        <div class="hs-cta">
          <div>
            <h2>准备好开始了吗？</h2>
            <p>选择你的环境，几分钟内跑起来。</p>
          </div>
          <div class="hs-cta-actions">
            <a class="hs-cta-btn hs-cta-btn--primary" href="/guide/env">
              <span class="hs-cta-btn-icon" v-html="icons.squad" />
              搭建 Multica 环境
            </a>
            <a class="hs-cta-btn hs-cta-btn--secondary" href="/view/">
              <span class="hs-cta-btn-icon" v-html="icons.view" />
              搭建 View 环境
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-showcase {
  position: relative;
  padding: 16px 0 24px;
}

.hs-section {
  padding: 0 24px;
}

.hs-container {
  margin: 0 auto;
  max-width: 1152px;
}

.hs-quick {
  margin-top: 12px;
}

.hs-heading {
  margin-bottom: 22px;
}

.hs-eyebrow {
  display: inline-block;
  margin-bottom: 8px;
  font-family: var(--atlas-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--atlas-cobalt-700);
}

.hs-heading h2 {
  margin: 0;
  font-size: 25px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.035em;
  color: var(--atlas-ink);
}

.hs-heading p {
  margin: 7px 0 0;
  font-size: 13.5px;
  color: var(--atlas-ink-muted);
}

.hs-quick-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.hs-quick-card {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 15px 16px;
  border: 0;
  border-radius: 16px;
  background: var(--atlas-surface);
  box-shadow: var(--atlas-shadow-panel);
  color: inherit;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.hs-quick-card:hover {
  box-shadow: var(--atlas-shadow-float);
  transform: translateY(-2px);
}

.hs-icon {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: var(--hs-tone-bg);
  color: var(--hs-tone-fg);
}

.hs-icon :deep(svg) {
  width: 20px;
  height: 20px;
}

.hs-icon--lg {
  width: 42px;
  height: 42px;
  border-radius: 11px;
  margin-bottom: 14px;
}

.hs-icon--lg :deep(svg) {
  width: 22px;
  height: 22px;
}

.hs-tone--teal {
  --hs-tone-bg: var(--atlas-teal-50);
  --hs-tone-fg: var(--atlas-teal);
}

.hs-tone--sky {
  --hs-tone-bg: var(--atlas-sky-50);
  --hs-tone-fg: var(--atlas-sky);
}

.hs-tone--lime {
  --hs-tone-bg: color-mix(in srgb, var(--atlas-lime) 34%, var(--atlas-surface));
  --hs-tone-fg: #5e6e16;
}

.hs-tone--coral {
  --hs-tone-bg: var(--atlas-amber-50);
  --hs-tone-fg: var(--atlas-orange);
}

.hs-tone--violet {
  --hs-tone-bg: var(--atlas-violet-50);
  --hs-tone-fg: var(--atlas-violet);
}

:global(.dark) .hs-tone--lime {
  --hs-tone-fg: var(--atlas-lime);
}

.hs-quick-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.hs-quick-text strong {
  overflow: hidden;
  font-size: 13.5px;
  font-weight: 750;
  letter-spacing: -0.015em;
  color: var(--atlas-ink);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hs-quick-text small {
  overflow: hidden;
  margin-top: 3px;
  font-size: 11.5px;
  color: var(--atlas-ink-muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hs-arrow {
  flex-shrink: 0;
  font-family: var(--atlas-mono);
  font-size: 15px;
  color: var(--atlas-ink-faint);
  transition: transform 0.2s ease, color 0.2s ease;
}

.hs-quick-card:hover .hs-arrow {
  color: var(--atlas-cobalt);
  transform: translateX(4px);
}

.hs-capabilities {
  margin-top: 52px;
}

.hs-cap-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.hs-cap-card {
  padding: 20px;
  border: 0;
  border-radius: 16px;
  background: var(--atlas-surface);
  box-shadow: var(--atlas-shadow-panel);
}

.hs-cap-card h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 750;
  letter-spacing: -0.02em;
  color: var(--atlas-ink);
}

.hs-cap-card p {
  margin: 7px 0 0;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--atlas-ink-muted);
}

.hs-flow-section {
  margin-top: 44px;
}

.hs-flow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 10px 14px;
  border: 0;
  border-radius: 12px;
  background: var(--atlas-surface);
  box-shadow: var(--atlas-shadow-panel);
}

.hs-flow-node {
  padding: 4px 10px;
  border: 1px solid var(--atlas-line);
  border-radius: 6px;
  background: var(--atlas-paper);
  font-family: var(--atlas-mono);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--atlas-ink-soft);
  white-space: nowrap;
}

.hs-flow-arrow {
  font-size: 12px;
  color: var(--atlas-cobalt);
}

.hs-cta-section {
  margin-top: 44px;
}

.hs-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 26px 30px;
  border: 0;
  border-radius: 18px;
  background:
    radial-gradient(420px 200px at 0% 0%, color-mix(in srgb, var(--atlas-cobalt) 9%, transparent), transparent 70%),
    var(--atlas-surface);
  box-shadow: var(--atlas-shadow-panel);
}

.hs-cta h2 {
  margin: 0;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.035em;
  color: var(--atlas-ink);
}

.hs-cta p {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--atlas-ink-muted);
}

.hs-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.hs-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 38px;
  padding: 0 15px;
  border: 1px solid transparent;
  border-radius: 9px;
  font-size: 12.5px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.18s ease, border-color 0.18s ease, background-color 0.18s ease, box-shadow 0.18s ease;
}

.hs-cta-btn:hover {
  transform: translateY(-2px);
}

.hs-cta-btn-icon {
  display: inline-flex;
  width: 16px;
  height: 16px;
}

.hs-cta-btn-icon :deep(svg) {
  width: 16px;
  height: 16px;
}

.hs-cta-btn--primary {
  border-color: var(--atlas-brand-solid);
  background: var(--atlas-brand-solid);
  color: #fff;
  box-shadow: 0 6px 16px -10px color-mix(in srgb, var(--atlas-brand-solid) 80%, transparent);
}

.hs-cta-btn--primary:hover {
  border-color: var(--atlas-brand-hover);
  background: var(--atlas-brand-hover);
}

.hs-cta-btn--secondary {
  border-color: var(--atlas-line);
  background: var(--atlas-surface);
  color: var(--atlas-ink-soft);
  box-shadow: var(--atlas-shadow-panel);
}

.hs-cta-btn--secondary:hover {
  border-color: var(--atlas-line-strong);
  color: var(--atlas-ink);
}

@media (min-width: 640px) {
  .hs-section {
    padding: 0 48px;
  }
}

@media (min-width: 960px) {
  .hs-section {
    padding: 0 64px;
  }
}

@media (max-width: 1023px) {
  .hs-quick-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hs-cap-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .hs-quick-grid,
  .hs-cap-grid {
    grid-template-columns: 1fr;
  }

  .hs-flow {
    border-radius: 12px;
  }

  .hs-cta {
    align-items: flex-start;
    flex-direction: column;
    padding: 22px;
  }
}
</style>
