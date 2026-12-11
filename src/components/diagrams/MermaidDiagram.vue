<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useTheme } from '@/composables/useTheme'

const props = defineProps<{ code: string }>()
const el = ref<HTMLDivElement>()
const error = ref('')
const { theme } = useTheme()
let counter = 0

async function render() {
  if (!el.value) return
  try {
    const mermaid = (await import('mermaid')).default
    const dark = theme.value === 'dark'
    mermaid.initialize({
      startOnLoad: false, securityLevel: 'strict', theme: 'base',
      themeVariables: {
        fontFamily: 'Inter, Cairo, sans-serif',
        primaryColor: dark ? '#0D4A42' : '#DCEBE7', primaryTextColor: dark ? '#F6F8F7' : '#0F1A18',
        primaryBorderColor: '#F5B82E', lineColor: dark ? '#A7B5B0' : '#4E5F5A',
        secondaryColor: dark ? '#072622' : '#F3F6F5', tertiaryColor: dark ? '#101716' : '#FFFFFF',
        attributeBackgroundColorOdd: dark ? '#101716' : '#FFFFFF', attributeBackgroundColorEven: dark ? '#142220' : '#F4F7F6',
        background: 'transparent', mainBkg: dark ? '#0D4A42' : '#E2F0EC',
        clusterBkg: dark ? '#072622' : '#F3F6F5', clusterBorder: dark ? '#0D4A42' : '#CBD8D4',
        actorBkg: dark ? '#0D4A42' : '#E2F0EC', actorTextColor: dark ? '#F6F8F7' : '#0F1A18',
        signalColor: dark ? '#F6F8F7' : '#0F1A18', signalTextColor: dark ? '#F6F8F7' : '#0F1A18',
      }
    })
    const { svg } = await mermaid.render(`mmd-${Date.now()}-${counter++}`, props.code)
    el.value.innerHTML = svg
    error.value = ''
  } catch (e) {
    error.value = 'تعذر عرض المخطط'
    console.error(e)
  }
}
onMounted(render)
watch([() => props.code, theme], render)
</script>
<template>
  <div class="card p-4 overflow-x-auto">
    <div ref="el" class="ltr flex justify-center [&_svg]:max-w-full" role="img" aria-label="مخطط معماري" />
    <p v-if="error" class="text-sm text-bad">{{ error }}</p>
  </div>
</template>
