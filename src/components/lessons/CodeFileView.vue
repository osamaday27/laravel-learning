<script setup lang="ts">
import { computed, ref } from 'vue'
import { Copy, Check, FileCode2, TerminalSquare } from 'lucide-vue-next'
import type { CodeFile } from '@/types'
import { highlight, parseLines } from '@/utils/highlight'

const props = defineProps<{ file: CodeFile; compact?: boolean }>()
const active = ref<number | null>(null)
const copied = ref(false)
const lines = computed(() => highlight(props.file.code, props.file.lang).split('\n'))
const activeLines = computed(() => active.value === null || !props.file.notes ? [] : parseLines(props.file.notes[active.value].lines))
const noteForLine = (n: number) => props.file.notes?.findIndex(x => parseLines(x.lines).includes(n)) ?? -1
const isTerminal = computed(() => props.file.lang === 'bash' || props.file.path === 'terminal')

async function copy() {
  try { await navigator.clipboard.writeText(props.file.code); copied.value = true; setTimeout(() => (copied.value = false), 1500) } catch { /* clipboard blocked */ }
}
function selectLine(n: number) { const i = noteForLine(n); if (i >= 0) active.value = active.value === i ? null : i }
</script>

<template>
  <div class="card overflow-hidden">
    <div class="flex flex-wrap items-center gap-2 px-3 py-2 border-b border-line bg-surface-2">
      <component :is="isTerminal ? TerminalSquare : FileCode2" :size="15" class="text-accent shrink-0" />
      <code class="ltr text-xs font-mono truncate">{{ file.path }}</code>
      <span class="chip font-mono !text-[10px]">{{ file.lang }}</span>
      <button class="btn-ghost !px-2 !py-1 text-xs ms-auto" @click="copy" :aria-label="'نسخ ' + file.path">
        <Check v-if="copied" :size="13" /><Copy v-else :size="13" />{{ copied ? 'تم النسخ' : 'نسخ' }}
      </button>
    </div>
    <p v-if="file.responsibility" class="px-3 py-1.5 text-xs text-muted border-b border-line"><b class="text-fg">المسؤولية:</b> {{ file.responsibility }}</p>
    <pre class="code !rounded-none !border-0 !m-0 !py-3 !px-0"><code><span v-for="(l, i) in lines" :key="i" class="flex"
        :class="[activeLines.includes(i + 1) ? 'line-hl' : '', noteForLine(i + 1) >= 0 ? 'cursor-pointer' : '']"
        @click="selectLine(i + 1)"><span class="select-none w-10 shrink-0 text-right pr-3 text-[#4d6660]"
          :class="noteForLine(i + 1) >= 0 ? '!text-accent' : ''">{{ i + 1 }}</span><span class="pr-4 whitespace-pre" v-html="l || ' '" /></span></code></pre>
    <ol v-if="file.notes?.length && !compact" class="border-t border-line divide-y divide-line" aria-label="شرح سطر بسطر">
      <li v-for="(n, i) in file.notes" :key="i">
        <button type="button" class="w-full text-right flex gap-3 px-3 py-2 text-sm transition-colors"
          :class="active === i ? 'bg-accent-soft' : 'hover:bg-surface-2'" :aria-pressed="active === i" @click="active = active === i ? null : i">
          <span class="font-mono text-xs text-accent shrink-0 w-14 ltr text-left pt-0.5">L{{ n.lines }}</span>
          <span class="leading-relaxed">{{ n.text }}</span>
        </button>
      </li>
    </ol>
  </div>
</template>
