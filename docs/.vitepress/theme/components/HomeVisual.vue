<script setup>
import BotAvatar from './BotAvatar.vue'
</script>

<template>
  <div class="devkit-visual" aria-hidden="true">
    <div class="devkit-aurora devkit-aurora--a" />
    <div class="devkit-aurora devkit-aurora--b" />
    <div class="devkit-glow" />
    <div class="devkit-orbit" />
    <div class="devkit-orbit devkit-orbit--inner" />

    <div class="devkit-frame">
      <div class="devkit-border-spin" />
      <div class="devkit-card">
        <div class="devkit-head">
          <div>
            <p class="devkit-eyebrow">开发工作台</p>
            <p class="devkit-title">View DevKit</p>
          </div>
          <span class="devkit-badge"><i />运行正常</span>
        </div>

        <div class="devkit-trend">
          <svg viewBox="0 0 240 56" fill="none" preserveAspectRatio="none">
            <defs>
              <linearGradient id="devkit-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#2f4bff" />
                <stop offset="55%" stop-color="#2c8fe0" />
                <stop offset="100%" stop-color="#d9f25f" />
              </linearGradient>
              <linearGradient id="devkit-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2f4bff" stop-opacity="0.2" />
                <stop offset="60%" stop-color="#2c8fe0" stop-opacity="0.06" />
                <stop offset="100%" stop-color="#2c8fe0" stop-opacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 38 C4 37.3 16.7 34.3 24 34 C31.3 33.7 37.3 37.3 44 36 C50.7 34.7 57.3 27 64 26 C70.7 25 77.3 30.8 84 30 C90.7 29.2 97.3 21.8 104 21 C110.7 20.2 117.3 25.8 124 25 C130.7 24.2 137.3 16.8 144 16 C150.7 15.2 157.3 20.8 164 20 C170.7 19.2 177.3 11.8 184 11 C190.7 10.2 197.3 15.8 204 15 C210.7 14.2 218 7 224 6 C230 5 237.3 8.5 240 9 V56 H0 Z" fill="url(#devkit-area)" />
            <path d="M0 38 C4 37.3 16.7 34.3 24 34 C31.3 33.7 37.3 37.3 44 36 C50.7 34.7 57.3 27 64 26 C70.7 25 77.3 30.8 84 30 C90.7 29.2 97.3 21.8 104 21 C110.7 20.2 117.3 25.8 124 25 C130.7 24.2 137.3 16.8 144 16 C150.7 15.2 157.3 20.8 164 20 C170.7 19.2 177.3 11.8 184 11 C190.7 10.2 197.3 15.8 204 15 C210.7 14.2 218 7 224 6 C230 5 237.3 8.5 240 9" stroke="url(#devkit-line)" stroke-width="5" stroke-opacity="0.18" stroke-linecap="round" vector-effect="non-scaling-stroke" />
            <path d="M0 38 C4 37.3 16.7 34.3 24 34 C31.3 33.7 37.3 37.3 44 36 C50.7 34.7 57.3 27 64 26 C70.7 25 77.3 30.8 84 30 C90.7 29.2 97.3 21.8 104 21 C110.7 20.2 117.3 25.8 124 25 C130.7 24.2 137.3 16.8 144 16 C150.7 15.2 157.3 20.8 164 20 C170.7 19.2 177.3 11.8 184 11 C190.7 10.2 197.3 15.8 204 15 C210.7 14.2 218 7 224 6 C230 5 237.3 8.5 240 9" stroke="url(#devkit-line)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
          </svg>
          <span class="devkit-dot"><i /></span>
          <div class="devkit-trend-meta">
            <span>环境状态</span>
            <span>Ready</span>
          </div>
        </div>

        <div class="devkit-stats">
          <div>
            <p>PHP</p>
            <strong class="gradient">8.4</strong>
          </div>
          <div>
            <p>Runtime</p>
            <strong class="coral">OpenCode V2</strong>
          </div>
        </div>

        <div class="devkit-rows">
          <div>
            <span>本地预览</span>
            <span class="ok"><i />开箱即用</span>
          </div>
          <div>
            <span>Agent 小队</span>
            <span class="coral-text"><i />自动协作</span>
          </div>
        </div>

        <div class="devkit-team">
          <div class="devkit-team-avatars">
            <BotAvatar variant="teal" size="sm" />
            <BotAvatar variant="sky" size="sm" />
            <BotAvatar variant="lime" size="sm" />
            <BotAvatar variant="coral" size="sm" />
            <span class="devkit-more">+5</span>
          </div>
          <div class="devkit-team-info">
            <p>多角色 Agent</p>
            <strong>正在协作</strong>
          </div>
          <span class="devkit-team-live"><i />LIVE</span>
        </div>
      </div>
    </div>

    <div class="devkit-chip devkit-chip--top">
      <span>Docker Compose</span>
    </div>

    <div class="devkit-agent devkit-agent--manager">
      <BotAvatar variant="teal" />
      <span class="devkit-agent-text"><strong>View Manager</strong><small>分派任务中</small></span>
      <span class="devkit-live" />
    </div>
    <div class="devkit-agent devkit-agent--spec">
      <BotAvatar variant="sky" />
      <span class="devkit-agent-text"><strong>View OpenSpec</strong><small>编写方案</small></span>
      <span class="devkit-live" />
    </div>
    <div class="devkit-agent devkit-agent--dev">
      <BotAvatar variant="lime" />
      <span class="devkit-agent-text"><strong>View Developer</strong><small>提交代码</small></span>
      <span class="devkit-live" />
    </div>
    <div class="devkit-agent devkit-agent--qa">
      <BotAvatar variant="coral" />
      <span class="devkit-agent-text"><strong>View QA</strong><small>回归测试</small></span>
      <span class="devkit-live" />
    </div>
    <div class="devkit-agent devkit-agent--reviewer">
      <BotAvatar variant="violet" />
      <span class="devkit-agent-text"><strong>View Reviewer</strong><small>代码审查</small></span>
      <span class="devkit-live" />
    </div>
  </div>
</template>

<style scoped>
.devkit-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: min(440px, 86vw);
  min-height: 430px;
  padding: 26px 0;
}

.devkit-aurora {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 560px;
  height: 560px;
  border-radius: 50%;
  background: conic-gradient(
    from 210deg,
    transparent 0deg,
    rgba(47, 75, 255, 0.42) 70deg,
    transparent 140deg,
    rgba(44, 143, 224, 0.38) 210deg,
    rgba(217, 242, 95, 0.4) 260deg,
    transparent 320deg
  );
  filter: blur(28px);
  mask-image: radial-gradient(closest-side, transparent 58%, #000 70%, #000 88%, transparent 98%);
  -webkit-mask-image: radial-gradient(closest-side, transparent 58%, #000 70%, #000 88%, transparent 98%);
  animation: devkit-aurora-spin 28s linear infinite;
  pointer-events: none;
}

.devkit-aurora--b {
  width: 440px;
  height: 440px;
  background: conic-gradient(
    from 30deg,
    transparent 0deg,
    rgba(14, 158, 138, 0.4) 80deg,
    transparent 160deg,
    rgba(134, 153, 255, 0.36) 240deg,
    transparent 320deg
  );
  animation-duration: 38s;
  animation-direction: reverse;
  opacity: 0.7;
}

.devkit-glow {
  position: absolute;
  inset: 24px -18px;
  border-radius: 48px;
  background:
    radial-gradient(52% 52% at 18% 14%, rgba(47, 75, 255, 0.16), transparent 72%),
    radial-gradient(46% 46% at 86% 84%, rgba(44, 143, 224, 0.12), transparent 72%),
    radial-gradient(42% 42% at 82% 12%, rgba(217, 242, 95, 0.12), transparent 70%);
  filter: blur(30px);
  pointer-events: none;
}

.devkit-frame {
  position: relative;
  z-index: 1;
  width: min(390px, 100%);
  padding: 0;
  border-radius: 22px;
  overflow: hidden;
  background: transparent;
  transform: rotate(-1.5deg);
  box-shadow: var(--atlas-shadow-float);
}

.devkit-frame::before {
  display: none;
}

.devkit-border-spin {
  display: none;
}

.devkit-card {
  position: relative;
  z-index: 1;
  overflow: hidden;
  padding: 22px 22px 20px;
  border-radius: 22px;
  background:
    radial-gradient(120% 110% at 0% 0%, color-mix(in srgb, var(--atlas-cobalt) 7%, transparent), transparent 56%),
    var(--atlas-surface);
}

:global(.dark) .devkit-card {
  background:
    radial-gradient(120% 110% at 0% 0%, color-mix(in srgb, var(--atlas-cobalt) 12%, transparent), transparent 56%),
    var(--atlas-surface);
}

.devkit-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.devkit-eyebrow {
  margin: 0;
  font-family: var(--atlas-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--atlas-ink-faint);
}

.devkit-title {
  margin: 4px 0 0;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--atlas-ink);
}

.devkit-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 9px;
  border: 1px solid var(--atlas-line);
  border-radius: 999px;
  background: var(--atlas-positive-bg);
  color: var(--atlas-positive);
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}

.devkit-badge i,
.devkit-dot i,
.devkit-chip--bottom i,
.devkit-rows i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 0 3px color-mix(in srgb, currentColor 16%, transparent);
}

.devkit-trend {
  position: relative;
  margin-top: 16px;
}

.devkit-trend svg {
  display: block;
  width: 100%;
  height: 54px;
}

.devkit-dot {
  position: absolute;
  top: 12%;
  right: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  color: var(--atlas-cobalt);
  background: var(--atlas-surface);
  box-shadow: 0 0 0 2px var(--atlas-surface);
}

.devkit-dot i {
  width: 8px;
  height: 8px;
  animation: devkit-pulse 2.4s ease-in-out infinite;
}

.devkit-trend-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 6px;
  font-family: var(--atlas-mono);
  font-size: 9px;
  letter-spacing: 0.04em;
  color: var(--atlas-ink-faint);
}

.devkit-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--atlas-line-soft);
}

.devkit-stats p {
  margin: 0;
  font-family: var(--atlas-mono);
  font-size: 8.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--atlas-ink-faint);
}

.devkit-stats strong {
  display: block;
  margin-top: 4px;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
}

.devkit-stats .gradient {
  color: var(--atlas-cobalt-700);
}

.devkit-stats .coral {
  color: var(--atlas-ink);
}

.devkit-rows {
  display: grid;
  gap: 9px;
  margin-top: 14px;
  padding-top: 13px;
  border-top: 1px solid var(--atlas-line-soft);
}

.devkit-rows > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
}

.devkit-rows > div > span:first-child {
  color: var(--atlas-ink-muted);
}

.devkit-rows .ok,
.devkit-rows .coral-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 650;
}

.devkit-rows .ok {
  color: var(--atlas-positive);
}

.devkit-rows .coral-text {
  color: var(--atlas-sky);
}

.devkit-chip {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 11px;
  border: 0;
  border-radius: 10px;
  background: color-mix(in srgb, var(--atlas-surface) 94%, transparent);
  color: var(--atlas-ink-muted);
  font-size: 11px;
  box-shadow: var(--atlas-shadow-float);
  backdrop-filter: blur(14px);
}

.devkit-chip strong {
  color: var(--atlas-ink);
  font-weight: 700;
}

.devkit-chip--top {
  top: -4px;
  right: 8px;
  font-family: var(--atlas-mono);
  font-size: 10px;
  animation: devkit-float 6s ease-in-out infinite;
}

.devkit-chip--bottom {
  right: 12px;
  bottom: 20px;
  color: var(--atlas-cobalt-700);
  animation: devkit-float 7s ease-in-out infinite reverse;
}

.devkit-chip--bottom span {
  color: var(--atlas-ink-muted);
}

.devkit-orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 500px;
  height: 500px;
  margin: -250px 0 0 -250px;
  border: 1px dashed color-mix(in srgb, var(--atlas-cobalt) 24%, transparent);
  border-radius: 50%;
  animation: devkit-orbit-spin 52s linear infinite;
  pointer-events: none;
}

.devkit-orbit::before {
  content: '';
  position: absolute;
  top: 50%;
  left: -4px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--atlas-cobalt);
  box-shadow: 0 0 12px color-mix(in srgb, var(--atlas-cobalt) 70%, transparent);
}

.devkit-orbit--inner {
  width: 430px;
  height: 430px;
  margin: -215px 0 0 -215px;
  border-color: color-mix(in srgb, var(--atlas-lime) 35%, transparent);
  animation-duration: 38s;
  animation-direction: reverse;
}

.devkit-orbit--inner::before {
  left: auto;
  right: 62px;
  top: 12%;
  background: var(--atlas-lime);
  box-shadow: 0 0 12px color-mix(in srgb, var(--atlas-lime) 70%, transparent);
}

.devkit-team {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  padding: 10px 12px;
  border: 0;
  border-radius: 12px;
  background: var(--atlas-paper);
}

.devkit-team-avatars {
  display: flex;
  align-items: center;
  padding-left: 6px;
}

.devkit-team-avatars .bot-avatar + .bot-avatar,
.devkit-more {
  margin-left: -4px;
}

.devkit-team-avatars .bot-avatar {
  box-shadow:
    0 0 0 2px var(--atlas-paper),
    inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

.devkit-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--atlas-cobalt-50);
  color: var(--atlas-cobalt-700);
  font-family: var(--atlas-mono);
  font-size: 8px;
  font-weight: 700;
  box-shadow: 0 0 0 2px var(--atlas-paper);
}

.devkit-team-info {
  flex: 1;
  min-width: 0;
}

.devkit-team-info p {
  margin: 0;
  font-size: 10px;
  color: var(--atlas-ink-faint);
}

.devkit-team-info strong {
  display: block;
  margin-top: 1px;
  font-size: 12px;
  color: var(--atlas-ink);
}

.devkit-team-live {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border: 1px solid var(--atlas-line);
  border-radius: 6px;
  background: var(--atlas-positive-bg);
  color: var(--atlas-positive);
  font-family: var(--atlas-mono);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.devkit-team-live i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  animation: devkit-pulse 1.8s ease-in-out infinite;
}

.devkit-agent {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 9px;
  border: 0;
  border-radius: 11px;
  background: color-mix(in srgb, var(--atlas-surface) 94%, transparent);
  box-shadow: var(--atlas-shadow-float);
  backdrop-filter: blur(14px);
  white-space: nowrap;
  animation: devkit-float 7s ease-in-out infinite;
}

.devkit-agent-text {
  display: flex;
  flex-direction: column;
  line-height: 1.18;
}

.devkit-agent-text strong {
  font-size: 10px;
  font-weight: 750;
  color: var(--atlas-ink);
}

.devkit-agent-text small {
  font-size: 9px;
  color: var(--atlas-ink-faint);
}

.devkit-live {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--atlas-status-online);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--atlas-status-online) 16%, transparent);
}

.devkit-agent--manager {
  top: 18px;
  left: -22px;
  animation-delay: -1s;
}

.devkit-agent--spec {
  top: 168px;
  left: -46px;
  animation-delay: -3s;
}

.devkit-agent--dev {
  top: 132px;
  right: -44px;
  animation-delay: -2s;
}

.devkit-agent--qa {
  bottom: -8px;
  left: -12px;
  animation-delay: -4s;
}

.devkit-agent--reviewer {
  right: -14px;
  bottom: -14px;
  animation-delay: -5s;
}

@keyframes devkit-orbit-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(1turn);
  }
}

@keyframes devkit-aurora-spin {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(1turn);
  }
}

@keyframes devkit-border-spin {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(1turn);
  }
}

@keyframes devkit-pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.55;
    transform: scale(0.7);
  }
}

@keyframes devkit-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-7px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .devkit-aurora,
  .devkit-border-spin,
  .devkit-dot i,
  .devkit-chip,
  .devkit-orbit,
  .devkit-agent,
  .devkit-team-live i {
    animation: none;
  }
}

@media (max-width: 959px) {
  .devkit-visual {
    min-height: 450px;
  }

  .devkit-frame {
    transform: none;
  }

  .devkit-agent--spec,
  .devkit-agent--reviewer {
    display: none;
  }
}

@media (max-width: 520px) {
  .devkit-agent--manager,
  .devkit-agent--qa {
    left: -8px;
  }

  .devkit-agent--dev {
    right: -8px;
  }

  .devkit-orbit {
    width: 380px;
    height: 380px;
    margin: -190px 0 0 -190px;
  }

  .devkit-orbit--inner {
    display: none;
  }
}
</style>
