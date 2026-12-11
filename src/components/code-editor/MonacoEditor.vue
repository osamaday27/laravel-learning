<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { loadMonaco } from '@/composables/useMonaco'

const props = defineProps<{ modelValue: string; language?: string; readOnly?: boolean; height?: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const el = ref<HTMLDivElement>()
const failed = ref(false)
const ready = ref(false)
type Editor = { getValue(): string; setValue(v: string): void; dispose(): void; onDidChangeModelContent(cb: () => void): void; updateOptions(o: object): void }
const editor = shallowRef<Editor | null>(null)

onMounted(async () => {
  try {
    const monaco = await loadMonaco()
    if (!el.value) return
    const ed = monaco.editor.create(el.value, {
      value: props.modelValue, language: props.language ?? 'php', theme: 'lea-dark', readOnly: props.readOnly,
      fontFamily: 'JetBrains Mono, monospace', fontLigatures: false, fontSize: 13, lineHeight: 21, minimap: { enabled: false },
      scrollBeyondLastLine: false, automaticLayout: true, tabSize: 4, padding: { top: 12 }, renderLineHighlight: 'all',
    })
    ed.onDidChangeModelContent(() => emit('update:modelValue', ed.getValue()))
    editor.value = ed as unknown as Editor
    ready.value = true
  } catch (e) {
    console.error(e)
    failed.value = true
  }
})
watch(() => props.modelValue, v => { if (editor.value && v !== editor.value.getValue()) editor.value.setValue(v) })
onBeforeUnmount(() => editor.value?.dispose())
</script>

<template>
  <div class="relative border border-line rounded-sm overflow-hidden" dir="ltr" :style="{ height: height ?? '420px' }">
    <div ref="el" class="absolute inset-0" />
    <div v-if="!ready && !failed" class="absolute inset-0 grid place-items-center text-sm text-muted bg-[var(--code-bg)]" dir="rtl">جاري تحميل المحرر…</div>
    <textarea v-if="failed" class="absolute inset-0 w-full h-full p-3 font-mono text-sm bg-[var(--code-bg)] text-[#D6E2DE] resize-none"
      :value="modelValue" spellcheck="false" aria-label="محرر الكود"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)" />
  </div>
</template>
