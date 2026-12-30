<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'

type Method = 'all' | 'allSettled' | 'any' | 'race'
type Result = { method: Method; at: number; ok: boolean; text: string }

const METHODS: Method[] = ['all', 'allSettled', 'any', 'race']
const rows = reactive([
  { name: 'A', ms: 300, ok: true },
  { name: 'B', ms: 600, ok: false },
  { name: 'C', ms: 900, ok: true }
])
const results = ref<Result[]>([])
const running = ref(false)
const longest = computed(() => Math.max(...rows.map((r) => r.ms)))

const show = (value: unknown): string =>
  value instanceof AggregateError
    ? `AggregateError: [${value.errors.map((e) => e.message).join(', ')}]`
    : value instanceof Error
      ? `Error: ${value.message}`
      : JSON.stringify(value, (_, v) => (v instanceof Error ? `Error: ${v.message}` : v), 1).replace(/\n\s*/g, ' ')

/** Real promises, not a simulation. */
async function run() {
  running.value = true
  results.value = []
  const start = performance.now()
  const promises = rows.map(({ name, ms, ok }) => new Promise<string>((resolve, reject) => setTimeout(() => (ok ? resolve(name) : reject(new Error(name))), ms)))
  const add = (method: Method, ok: boolean, value: unknown) => results.value.push({ method, at: Math.round(performance.now() - start), ok, text: show(value) })
  await Promise.all(METHODS.map((m) => (Promise[m](promises) as Promise<unknown>).then((v) => add(m, true, v), (e) => add(m, false, e))))
  running.value = false
}

const result = (m: Method) => results.value.find((r) => r.method === m)
onMounted(run)
</script>

<template>
  <div class="runner">
    <div v-for="r in rows" :key="r.name" class="runner-row">
      <strong>{{ r.name }}</strong>
      <label>
        <span class="runner-sr">When {{ r.name }} finishes</span>
        <select v-model.number="r.ms" :disabled="running" @change="run">
          <option v-for="ms in [300, 600, 900, 1200]" :key="ms" :value="ms">after {{ ms }} ms</option>
        </select>
      </label>
      <label>
        <span class="runner-sr">How {{ r.name }} ends</span>
        <select v-model="r.ok" :disabled="running" @change="run">
          <option :value="true">works</option>
          <option :value="false">fails</option>
        </select>
      </label>
      <span class="runner-track" aria-hidden="true"><span :class="['runner-bar', { bad: !r.ok }]" :style="{ width: `${(r.ms / longest) * 100}%` }"></span></span>
    </div>
    <button type="button" class="runner-btn" :disabled="running" @click="run">{{ running ? 'Running…' : 'Run again' }}</button>
    <dl aria-live="polite">
      <div v-for="m in METHODS" :key="m">
        <dt><code>Promise.{{ m }}</code></dt>
        <dd v-if="result(m)">
          <span :class="result(m)!.ok ? 'good' : 'bad'">{{ result(m)!.ok ? 'fulfilled' : 'rejected' }}</span> after {{ result(m)!.at }} ms
          <code class="runner-value">{{ result(m)!.text }}</code>
        </dd>
        <dd v-else>waiting…</dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.runner { margin: 24px 0 32px; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }
.runner-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
.runner select { min-height: 40px; padding: 0 10px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); color: var(--vp-c-text-1); font-size: 16px; appearance: auto; }
.runner-track { flex: 1; min-width: 0; height: 8px; border-radius: 4px; background: var(--vp-c-divider); }
.runner-bar { display: block; height: 100%; border-radius: 4px; background: var(--vp-c-green-1); }
.runner-bar.bad { background: var(--vp-c-red-1); }
.runner-btn { min-height: 40px; margin-top: 6px; padding: 0 18px; border-radius: 20px; font-weight: 600; color: var(--vp-button-brand-text); background: var(--vp-button-brand-bg); cursor: pointer; }
.runner-btn:disabled { opacity: 0.6; cursor: default; }
.runner dl { margin: 18px 0 0; }
.runner dl > div { padding: 12px 0; border-top: 1px solid var(--vp-c-divider); min-height: 88px; }
.runner dd { margin: 4px 0 0; font-size: 15px; }
.runner-value { display: block; margin-top: 6px; overflow-wrap: anywhere; white-space: pre-wrap; }
.good { color: var(--vp-c-green-1); font-weight: 600; }
.bad { color: var(--vp-c-red-1); font-weight: 600; }
.runner-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 480px) { .runner { padding: 16px; } .runner-row { gap: 8px; } .runner select { padding: 0 6px; } }
</style>
