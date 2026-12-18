<script setup>
import DefaultTheme from 'vitepress/theme'
import HomeVisual from './components/HomeVisual.vue'
import HomeShowcase from './components/HomeShowcase.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #home-hero-image>
      <HomeVisual />
    </template>
    <template #home-hero-after>
      <HomeShowcase />
    </template>
  </Layout>
</template>
