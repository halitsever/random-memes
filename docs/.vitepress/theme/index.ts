import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Faq from './components/Faq.vue'
import FetchTimeout from './components/FetchTimeout.vue'
import PromiseRunner from './components/PromiseRunner.vue'
import RandomMeme from './components/RandomMeme.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Faq', Faq)
    app.component('FetchTimeout', FetchTimeout)
    app.component('PromiseRunner', PromiseRunner)
    app.component('RandomMeme', RandomMeme)
  }
} satisfies Theme
