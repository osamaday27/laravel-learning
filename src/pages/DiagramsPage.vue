<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { diagrams, diagramById } from '@/data/diagrams'
import { useProgress } from '@/stores/progress'
import InteractiveDiagram from '@/components/diagrams/InteractiveDiagram.vue'
const route = useRoute()
const p = useProgress()
const d = computed(() => diagramById[route.params.id as string] ?? diagrams[0])
watch(d, v => p.viewDiagram(v.id), { immediate: true })
</script>
<template>
  <div class="space-y-4">
    <header><h1 class="text-2xl font-bold">المخططات التفاعلية <span class="text-muted text-base font-normal">Architecture & Request Lifecycle</span></h1>
      <p class="text-muted mt-1">شغّل الحركة لمتابعة التدفق، وانقر أي مكوّن لقراءة شرحه.</p></header>
    <div class="flex flex-wrap gap-2" role="tablist">
      <RouterLink v-for="x in diagrams" :key="x.id" :to="`/diagrams/${x.id}`" role="tab" :aria-selected="x.id === d.id" class="btn-ghost !py-1.5 text-xs"
        :class="x.id === d.id ? '!border-accent !text-accent' : ''">{{ x.title }}<span v-if="p.s.diagramsViewed.includes(x.id) && x.id !== d.id" class="text-ok">✓</span></RouterLink>
    </div>
    <div class="card p-4"><h2 class="font-bold">{{ d.title }} <span class="text-sm text-muted font-normal">{{ d.en }}</span></h2><p class="text-sm text-muted mt-1">{{ d.description }}</p></div>
    <InteractiveDiagram :diagram="d" />
  </div>
</template>
