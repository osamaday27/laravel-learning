<script setup lang="ts">
import { Lock } from 'lucide-vue-next'
import { projects, plannedProjects } from '@/data/projects'
import DifficultyChip from '@/components/ui/DifficultyChip.vue'
const all = [...projects.map(p => ({ ...p, ready: true })), ...plannedProjects.map(p => ({ ...p, ready: false, summary: p.modules.join(' · ') }))].sort((a, b) => a.number.localeCompare(b.number))
</script>
<template>
  <div class="space-y-6">
    <header><h1 class="text-2xl font-bold">أكاديمية المشاريع <span class="text-muted text-base font-normal">Practical Project Academy</span></h1>
      <p class="text-muted mt-1">مشاريع بصعوبة متدرجة. كل مشروع: متطلبات، ERD، معمارية، هيكل مجلدات، خارطة تنفيذ، كود فعلي، اختبارات، أمان، ونشر.</p></header>
    <div class="grid md:grid-cols-2 gap-4">
      <template v-for="pr in all" :key="pr.id">
        <RouterLink v-if="pr.ready" :to="`/projects/${pr.id}`" class="card p-5 hover:border-accent transition-colors">
          <div class="flex items-center gap-2"><span class="font-mono text-accent text-sm">PROJECT {{ pr.number }}</span><DifficultyChip :level="pr.difficulty" /></div>
          <h2 class="text-lg font-bold mt-1">{{ pr.titleAr }} <span class="text-sm text-muted font-normal">{{ pr.title }}</span></h2>
          <p class="text-sm text-muted mt-2 leading-relaxed">{{ pr.summary }}</p>
        </RouterLink>
        <div v-else class="card p-5 border-dashed opacity-60">
          <div class="flex items-center gap-2"><Lock :size="14" /><span class="font-mono text-sm">PROJECT {{ pr.number }}</span><DifficultyChip :level="pr.difficulty" /><span class="chip ms-auto">قيد الإعداد</span></div>
          <h2 class="text-lg font-bold mt-1">{{ pr.titleAr }}</h2><p class="text-xs text-muted mt-2">{{ pr.summary }}</p>
        </div>
      </template>
    </div>
  </div>
</template>
