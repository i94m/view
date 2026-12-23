// .vitepress/theme/index.js
import DefaultTheme from 'vitepress/theme'
import '@fontsource-variable/manrope'
import Layout from './Layout.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
}
