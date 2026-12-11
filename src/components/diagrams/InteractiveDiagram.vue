<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-vue-next'
import type { Diagram } from '@/data/diagrams'
import { highlight } from '@/utils/highlight'

const props = defineProps<{ diagram: Diagram }>()
const selected = ref<string | null>(null)
const step = ref(-1)
const playing = ref(false)
let timer: number | undefined

const COL = 170, ROW = 96, W = 140, H = 52, PAD = 16
const maxX = computed(() => Math.max(...props.diagram.nodes.map(n => n.x)))
const maxY = computed(() => Math.max(...props.diagram.nodes.map(n => n.y)))
const vbW = computed(() => maxX.value * COL + W + PAD * 2)
const vbH = computed(() => maxY.value * ROW + H + PAD * 2)
const pos = (id: string) => { const n = props.diagram.nodes.find(x => x.id === id)!; return { x: PAD + n.x * COL, y: PAD + n.y * ROW } }
const activeNode = computed(() => (step.value >= 0 ? props.diagram.steps[step.value]?.node : null))
const prevNode = computed(() => (step.value > 0 ? props.diagram.steps[step.value - 1]?.node : null))
const info = computed(() => props.diagram.nodes.find(n => n.id === (selected.value ?? activeNode.value)))

function edgePath([a, b]: [string, string]) {
  const p = pos(a), q = pos(b)
  const x1 = p.x + W / 2, y1 = p.y + H / 2, x2 = q.x + W / 2, y2 = q.y + H / 2
  const dx = x2 - x1, dy = y2 - y1
  // clip to box borders
  const t1 = Math.min(Math.abs((W / 2) / (dx || 1e-6)), Math.abs((H / 2) / (dy || 1e-6)))
  const t2 = t1
  return `M${x1 + dx * t1} ${y1 + dy * t1} L${x2 - dx * t2} ${y2 - dy * t2}`
}
const isActiveEdge = (e: [string, string]) => prevNode.value === e[0] && activeNode.value === e[1]

function tick() { if (step.value < props.diagram.steps.length - 1) step.value++; else stop() }
function play() { if (step.value >= props.diagram.steps.length - 1) step.value = -1; selected.value = null; playing.value = true; tick(); timer = window.setInterval(tick, 1500) }
function stop() { playing.value = false; clearInterval(timer) }
function reset() { stop(); step.value = -1; selected.value = null }
function select(id: string) { selected.value = id; stop() }
watch(() => props.diagram.id, reset)
onUnmounted(stop)
</script>

<template>
  <div class="grid xl:grid-cols-[1fr_320px] gap-4">
    <div class="card p-4">
      <div class="flex flex-wrap items-center gap-2 mb-3">
        <button v-if="!playing" class="btn-primary" @click="play"><Play :size="15" /> تشغيل الحركة</button>
        <button v-else class="btn-ghost" @click="stop"><Pause :size="15" /> إيقاف</button>
        <button class="btn-ghost" :disabled="playing" @click="tick(); selected = null"><SkipForward :size="15" class="rotate-180" /> خطوة</button>
        <button class="btn-ghost" @click="reset"><RotateCcw :size="15" /> إعادة</button>
        <span class="text-xs text-muted ms-auto">انقر أي مكوّن لقراءة شرحه</span>
      </div>
      <div class="overflow-x-auto" dir="ltr">
        <svg :viewBox="`0 0 ${vbW} ${vbH}`" :style="{ minWidth: Math.min(vbW, 560) + 'px' }" class="w-full" role="group" :aria-label="diagram.en">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--muted)" /></marker>
            <marker id="arr-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--accent)" /></marker>
          </defs>
          <path v-for="(e, i) in diagram.edges" :key="i" :d="edgePath(e)" fill="none" stroke-width="2"
            :stroke="isActiveEdge(e) ? 'var(--accent)' : 'var(--border)'" :class="isActiveEdge(e) ? 'flow-dash' : ''"
            :marker-end="isActiveEdge(e) ? 'url(#arr-a)' : 'url(#arr)'" />
          <g v-for="n in diagram.nodes" :key="n.id" :transform="`translate(${pos(n.id).x} ${pos(n.id).y})`"
            class="cursor-pointer" role="button" tabindex="0" :aria-label="n.label" @click="select(n.id)" @keydown.enter="select(n.id)">
            <rect :width="W" :height="H" rx="4" class="transition-all"
              :fill="activeNode === n.id ? 'var(--accent)' : selected === n.id ? 'var(--surface-2)' : 'var(--surface)'"
              :stroke="activeNode === n.id || selected === n.id ? 'var(--accent)' : 'var(--brand-2)'" stroke-width="1.5" />
            <text :x="W / 2" :y="n.sub ? 22 : 31" text-anchor="middle" font-size="12" font-weight="600"
              :fill="activeNode === n.id ? 'var(--on-accent)' : 'var(--text)'" font-family="Inter, Cairo, sans-serif">{{ n.label }}</text>
            <text v-if="n.sub" :x="W / 2" y="39" text-anchor="middle" font-size="10"
              :fill="activeNode === n.id ? 'var(--on-accent)' : 'var(--muted)'" font-family="JetBrains Mono, monospace">{{ n.sub }}</text>
          </g>
        </svg>
      </div>
      <div class="mt-3 p-3 bg-bg border-r-2 border-accent rounded-sm text-sm min-h-11" aria-live="polite">
        <template v-if="step >= 0"><b class="font-mono text-accent">{{ step + 1 }}/{{ diagram.steps.length }}</b> {{ diagram.steps[step].text }}</template>
        <span v-else class="text-muted">اضغط "تشغيل الحركة" لمتابعة التدفق خطوة بخطوة.</span>
      </div>
    </div>
    <aside class="card p-4 h-fit">
      <template v-if="info">
        <div class="text-xs text-muted mb-1">المكوّن</div>
        <h3 class="font-bold ltr text-right">{{ info.label }}</h3>
        <p v-if="info.sub" class="text-xs font-mono text-muted ltr text-right">{{ info.sub }}</p>
        <p class="text-sm leading-relaxed mt-3">{{ info.desc }}</p>
        <pre v-if="info.code" class="code mt-3 text-xs"><code v-html="highlight(info.code, 'php')" /></pre>
      </template>
      <p v-else class="text-sm text-muted">انقر أي مكوّن في المخطط، أو شغّل الحركة، لعرض شرحه هنا.</p>
      <RouterLink v-if="diagram.lesson" :to="`/lessons/${diagram.lesson}`" class="btn-ghost w-full mt-4">الدرس المرتبط</RouterLink>
    </aside>
  </div>
</template>
