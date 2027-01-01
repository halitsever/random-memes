<script setup lang="ts">
import { computed, ref } from 'vue'
import { longest, write } from '../fetch-timeout'

const seconds = ref(5)
const retries = ref(0)
const cancel = ref(false)
const body = ref<'json' | 'text'>('json')
const copied = ref(false)

const options = computed(() => ({ seconds: Math.min(300, Math.max(0.1, Number(seconds.value) || 5)), retries: retries.value, cancel: cancel.value, body: body.value }))
const code = computed(() => write(options.value))
const most = computed(() => Math.round(longest(options.value) * 10) / 10)

async function copy() {
  await navigator.clipboard.writeText(code.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 1600)
}
</script>

<template>
  <div class="ftb">
    <div class="ftb-grid">
      <label>Give up after (seconds) <input v-model="seconds" type="number" min="0.1" max="300" step="any" /></label>
      <label>
        Try again
        <select v-model.number="retries">
          <option :value="0">never</option>
          <option :value="1">once</option>
          <option :value="2">twice</option>
          <option :value="3">three times</option>
        </select>
      </label>
      <label>
        Read the answer as
        <select v-model="body">
          <option value="json">JSON</option>
          <option value="text">text</option>
        </select>
      </label>
    </div>
    <label class="ftb-check"><input v-model="cancel" type="checkbox" /> Add a Cancel button</label>
    <div class="ftb-head">
      <strong>Your code</strong>
      <button type="button" @click="copy">{{ copied ? 'Copied' : 'Copy' }}</button>
    </div>
    <pre tabindex="0" aria-label="Your code"><code>{{ code }}</code></pre>
    <p role="status">The longest it can take: {{ most }} {{ most === 1 ? 'second' : 'seconds' }}{{ retries ? ', with the pauses between tries' : '' }}.</p>
  </div>
</template>

<style scoped>
.ftb { margin: 24px 0 32px; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }
.ftb-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; align-items: end; }
.ftb label { font-size: 14px; font-weight: 600; }
.ftb :is(input:not([type='checkbox']), select) { display: block; width: 100%; height: 44px; margin-top: 6px; padding: 0 12px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); color: var(--vp-c-text-1); font-size: 16px; font-weight: 400; }
.ftb select { appearance: auto; }
.ftb .ftb-check { display: flex; align-items: center; gap: 10px; min-height: 44px; margin-top: 8px; font-size: 15px; font-weight: 400; }
.ftb-check input { width: 18px; height: 18px; }
.ftb-head { display: flex; align-items: center; justify-content: space-between; margin: 6px 0 8px; }
.ftb button { min-height: 40px; padding: 0 18px; border-radius: 20px; font-weight: 600; color: var(--vp-button-brand-text); background: var(--vp-button-brand-bg); cursor: pointer; }
.ftb pre { margin: 0; padding: 14px; overflow: auto; border-radius: 8px; background: var(--vp-c-bg); }
.ftb pre code { padding: 0; background: none; color: var(--vp-c-text-1); font-size: 13.5px; line-height: 1.6; }
.ftb p { margin: 12px 0 0; font-size: 15px; }
@media (max-width: 560px) { .ftb { padding: 16px; } .ftb-grid { grid-template-columns: 1fr; } }
</style>
