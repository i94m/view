<script setup>
defineProps({
  variant: {
    type: String,
    default: 'teal',
  },
  size: {
    type: String,
    default: 'md',
  },
})
</script>

<template>
  <svg
    class="bot-avatar"
    :class="[`bot-avatar--${variant}`, `bot-avatar--${size}`]"
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    shape-rendering="geometricPrecision"
  >
    <path d="M20 5v6" stroke="var(--bot-a)" stroke-width="2" stroke-linecap="round" />
    <circle cx="20" cy="4" r="3" fill="var(--atlas-lime, #d9f25f)" stroke="var(--bot-b)" stroke-width="1" />
    <rect x="3.5" y="18" width="4" height="9" rx="2" fill="var(--bot-b)" />
    <rect x="32.5" y="18" width="4" height="9" rx="2" fill="var(--bot-b)" />
    <rect x="7" y="11" width="26" height="24" rx="9" fill="var(--bot-a)" stroke="var(--bot-b)" stroke-width="1.5" />
    <rect x="11" y="16.5" width="18" height="12" rx="5" fill="var(--bot-b)" fill-opacity="0.28" />
    <circle cx="16" cy="22" r="2.4" fill="#fff" />
    <circle cx="24" cy="22" r="2.4" fill="#fff" />
    <path d="M16.5 27c1 1.2 2.3 1.8 3.5 1.8s2.5-.6 3.5-1.8" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity="0.8" />
  </svg>
</template>

<style scoped>
.bot-avatar {
  --bot-a: #0e9e8a;
  --bot-b: #0a6b60;
  display: block;
  flex-shrink: 0;
}

.bot-avatar--md {
  width: 32px;
  height: 32px;
}

.bot-avatar--sm {
  width: 22px;
  height: 22px;
}

.bot-avatar--sky {
  --bot-a: #2c8fe0;
  --bot-b: #1d5f98;
}

.bot-avatar--lime {
  --bot-a: #b7d142;
  --bot-b: #5e6e16;
}

.bot-avatar--coral {
  --bot-a: #c67a06;
  --bot-b: #8a5300;
}

.bot-avatar--violet {
  --bot-a: #6e5ae8;
  --bot-b: #4d3bb8;
}
</style>
