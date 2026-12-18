<script setup>
import DefaultTheme from 'vitepress/theme'
import HomeVisual from './components/HomeVisual.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #home-hero-image>
      <HomeVisual />
    </template>
  </Layout>
</template>
