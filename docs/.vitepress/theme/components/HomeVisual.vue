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
                <stop offset="0%" stop-color="#14b8a6" />
                <stop offset="55%" stop-color="#22d3ee" />
                <stop offset="100%" stop-color="#a3e635" />
              </linearGradient>
              <linearGradient id="devkit-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.26" />
                <stop offset="60%" stop-color="#22d3ee" stop-opacity="0.08" />
                <stop offset="100%" stop-color="#22d3ee" stop-opacity="0" />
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
    rgba(20, 184, 166, 0.65) 70deg,
    transparent 140deg,
    rgba(251, 146, 60, 0.5) 210deg,
    rgba(163, 230, 53, 0.55) 260deg,
    transparent 320deg
  );
  filter: blur(24px);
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
    rgba(45, 212, 191, 0.6) 80deg,
    transparent 160deg,
    rgba(251, 191, 36, 0.45) 240deg,
    transparent 320deg
  );
  animation-duration: 38s;
  animation-direction: reverse;
  opacity: 0.75;
}

.devkit-glow {
  position: absolute;
  inset: 24px -18px;
  border-radius: 48px;
  background:
    radial-gradient(52% 52% at 18% 14%, rgba(20, 184, 166, 0.24), transparent 72%),
    radial-gradient(46% 46% at 86% 84%, rgba(251, 146, 60, 0.18), transparent 72%),
    radial-gradient(42% 42% at 82% 12%, rgba(163, 230, 53, 0.16), transparent 70%);
  filter: blur(28px);
  pointer-events: none;
}

.devkit-frame {
  position: relative;
  z-index: 1;
  width: min(390px, 100%);
  padding: 2px;
  border-radius: 28px;
  overflow: hidden;
  background: color-mix(in srgb, var(--vp-c-brand-2) 16%, transparent);
  transform: rotate(-1.5deg);
}

.devkit-frame::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
  pointer-events: none;
}

.devkit-border-spin {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 240%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  background: conic-gradient(
    from 0deg,
    transparent 0deg 220deg,
    rgba(20, 184, 166, 0.18) 255deg,
    rgba(20, 184, 166, 0.72) 310deg,
    rgba(163, 230, 53, 0.95) 336deg,
    #ecfccb 350deg,
    transparent 360deg
  );
  animation: devkit-border-spin 7s linear infinite;
  pointer-events: none;
}

.devkit-card {
  position: relative;
  z-index: 1;
  overflow: hidden;
  padding: 24px 24px 22px;
  border-radius: 26px;
  background:
    radial-gradient(120% 110% at 0% 0%, rgba(20, 184, 166, 0.12), transparent 56%),
    radial-gradient(110% 100% at 100% 100%, rgba(251, 146, 60, 0.08), transparent 56%),
    var(--vp-c-bg-elv);
  backdrop-filter: blur(18px);
}

:global(.dark) .devkit-card {
  background:
    radial-gradient(120% 110% at 0% 0%, rgba(45, 212, 191, 0.13), transparent 56%),
    radial-gradient(110% 100% at 100% 100%, rgba(251, 146, 60, 0.07), transparent 56%),
    var(--vp-c-bg-elv);
}

.devkit-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.devkit-eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--vp-c-text-3);
}

.devkit-title {
  margin: 3px 0 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.devkit-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(20, 184, 166, 0.10);
  color: var(--vp-c-brand-1);
  font-size: 11px;
  font-weight: 600;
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
  box-shadow: 0 0 0 3px color-mix(in srgb, currentColor 20%, transparent);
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
  color: var(--vp-c-brand-2);
  background: var(--vp-c-bg-elv);
  box-shadow: 0 0 0 2px var(--vp-c-bg-elv);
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
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.devkit-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 16px;
}

.devkit-stats p {
  margin: 0;
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.devkit-stats strong {
  display: block;
  margin-top: 2px;
  font-size: 15px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.devkit-stats .gradient {
  background: linear-gradient(120deg, var(--vp-c-brand-1), #0ea5e9);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.devkit-stats .coral {
  color: #ea580c;
}

:global(.dark) .devkit-stats .coral {
  color: #fdba74;
}

.devkit-rows {
  display: grid;
  gap: 9px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--vp-c-divider);
}

.devkit-rows > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
}

.devkit-rows > div > span:first-child {
  color: var(--vp-c-text-3);
}

.devkit-rows .ok,
.devkit-rows .coral-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
}

.devkit-rows .ok {
  color: var(--vp-c-brand-1);
}

.devkit-rows .coral-text {
  color: #ea580c;
}

:global(.dark) .devkit-rows .coral-text {
  color: #fdba74;
}

.devkit-chip {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 11px;
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-2) 18%, transparent);
  border-radius: 12px;
  background: color-mix(in srgb, var(--vp-c-bg-elv) 82%, transparent);
  color: var(--vp-c-text-2);
  font-size: 11px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(14px);
}

.devkit-chip strong {
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.devkit-chip--top {
  top: -4px;
  right: 8px;
  animation: devkit-float 6s ease-in-out infinite;
}

.devkit-chip--bottom {
  right: 12px;
  bottom: 20px;
  color: var(--vp-c-brand-1);
  animation: devkit-float 7s ease-in-out infinite reverse;
}

.devkit-chip--bottom span {
  color: var(--vp-c-text-2);
}

:global(.dark) .devkit-chip {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
}

.devkit-orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 500px;
  height: 500px;
  margin: -250px 0 0 -250px;
  border: 1px dashed rgba(20, 184, 166, 0.20);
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
  background: #14b8a6;
  box-shadow: 0 0 12px rgba(20, 184, 166, 0.8);
}

.devkit-orbit--inner {
  width: 430px;
  height: 430px;
  margin: -215px 0 0 -215px;
  border-color: rgba(163, 230, 53, 0.18);
  animation-duration: 38s;
  animation-direction: reverse;
}

.devkit-orbit--inner::before {
  left: auto;
  right: 62px;
  top: 12%;
  background: #a3e635;
  box-shadow: 0 0 12px rgba(163, 230, 53, 0.8);
}

.devkit-team {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-2) 14%, transparent);
  border-radius: 14px;
  background: color-mix(in srgb, var(--vp-c-brand-2) 5%, var(--vp-c-bg-elv));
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
    0 0 0 2px var(--vp-c-bg-elv),
    inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

.devkit-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 9px;
  font-weight: 700;
  box-shadow: 0 0 0 2px var(--vp-c-bg-elv);
}

.devkit-team-info {
  flex: 1;
  min-width: 0;
}

.devkit-team-info p {
  margin: 0;
  font-size: 10px;
  color: var(--vp-c-text-3);
}

.devkit-team-info strong {
  display: block;
  margin-top: 1px;
  font-size: 12px;
  color: var(--vp-c-text-1);
}

.devkit-team-live {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border-radius: 999px;
  background: rgba(34, 197, 94, 0.10);
  color: #16a34a;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.06em;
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
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-2) 18%, transparent);
  border-radius: 14px;
  background: color-mix(in srgb, var(--vp-c-bg-elv) 86%, transparent);
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.07);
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
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.devkit-agent-text small {
  font-size: 9px;
  color: var(--vp-c-text-3);
}

.devkit-live {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.16);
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

:global(.dark) .devkit-agent,
:global(.dark) .devkit-chip {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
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
