<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { ACCESS, GOALS, next, status, type Access, type Goal } from '../reddit-access'

const access = ref<Access>('none')
const goal = ref<Goal>('bot')
// The page is built once, the days are counted when it is read.
const now = ref(Date.UTC(2027, 0, 1))
onMounted(() => (now.value = Date.now()))

const state = computed(() => status(access.value, now.value))
const way = computed(() => next(goal.value))
</script>

<template>
  <div class="ra">
    <div class="ra-grid">
      <label>
        What you have today
        <select v-model="access">
          <option v-for="(name, id) in ACCESS" :key="id" :value="id">{{ name }}</option>
        </select>
      </label>
      <label>
        What it is for
        <select v-model="goal">
          <option v-for="(name, id) in GOALS" :key="id" :value="id">{{ name }}</option>
        </select>
      </label>
    </div>
    <div aria-live="polite">
      <p class="ra-title">{{ state.title }}</p>
      <p>{{ state.text }}</p>
      <p class="ra-title">What to do</p>
      <p>
        {{ way.text }}
        <a v-if="way.link" :href="way.link[1].startsWith('/') ? withBase(way.link[1] + '.html') : way.link[1]">{{ way.link[0] }}</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.ra { margin: 24px 0 32px; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }
.ra-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.ra label { font-size: 14px; font-weight: 600; }
.ra select { display: block; width: 100%; height: 44px; margin-top: 6px; padding: 0 12px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); color: var(--vp-c-text-1); font-size: 16px; font-weight: 400; appearance: auto; }
.ra p { margin: 6px 0 0; font-size: 16px; line-height: 1.6; }
.ra .ra-title { margin-top: 18px; font-weight: 600; }
@media (max-width: 560px) { .ra { padding: 16px; } .ra-grid { grid-template-columns: 1fr; } }
</style>
