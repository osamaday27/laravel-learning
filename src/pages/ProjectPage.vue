<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCircle2 } from 'lucide-vue-next'
import { projectById } from '@/data/projects'
import { useProgress } from '@/stores/progress'
import CodeFileView from '@/components/lessons/CodeFileView.vue'
import MermaidDiagram from '@/components/diagrams/MermaidDiagram.vue'
import DifficultyChip from '@/components/ui/DifficultyChip.vue'
import NotFoundPage from './NotFoundPage.vue'

const route = useRoute()
const p = useProgress()
const pr = computed(() => projectById[route.params.id as string])
const tab = ref('requirements')
const tabs = [['requirements', 'المتطلبات'], ['erd', 'ERD'], ['architecture', 'المعمارية'], ['folders', 'هيكل المجلدات'], ['roadmap', 'خارطة التطوير'], ['implementation', 'التنفيذ'], ['testing', 'الاختبارات'], ['security', 'الأمان والنشر']] as const
watch(pr, v => { if (v) p.openProject(v.id, v.titleAr); tab.value = 'requirements' }, { immediate: true })
</script>
<template>
  <NotFoundPage v-if="!pr" />
  <div v-else class="space-y-5">
    <header class="card p-6 !bg-deep">
      <div class="flex items-center gap-2"><span class="font-mono text-accent text-sm">PROJECT {{ pr.number }}</span><DifficultyChip :level="pr.difficulty" /></div>
      <h1 class="text-2xl font-bold mt-1">{{ pr.titleAr }} <span class="text-base text-muted font-normal">{{ pr.title }}</span></h1>
      <p class="mt-2 leading-relaxed">{{ pr.summary }}</p>
      <div class="flex flex-wrap gap-2 mt-3"><span v-for="s in pr.stack" :key="s" class="chip">{{ s }}</span></div>
    </header>
    <div class="flex flex-wrap gap-1 border-b border-line" role="tablist">
      <button v-for="[k, label] in tabs" :key="k" role="tab" :aria-selected="tab === k" class="px-3 py-2 text-sm border-b-2 -mb-px transition-colors"
        :class="tab === k ? 'border-accent text-fg font-semibold' : 'border-transparent text-muted hover:text-fg'" @click="tab = k">{{ label }}</button>
    </div>

    <section v-if="tab === 'requirements'" class="grid lg:grid-cols-3 gap-4">
      <div class="card p-4"><h2 class="font-semibold mb-2">متطلبات المشروع</h2><ul class="text-sm space-y-1.5 list-disc pr-5"><li v-for="x in pr.requirements" :key="x">{{ x }}</li></ul></div>
      <div class="card p-4"><h2 class="font-semibold mb-2">المتطلبات الوظيفية</h2><ul class="text-sm space-y-1.5"><li v-for="x in pr.functional" :key="x" class="flex gap-2"><CheckCircle2 :size="15" class="text-ok shrink-0 mt-0.5" />{{ x }}</li></ul></div>
      <div class="card p-4"><h2 class="font-semibold mb-2">المتطلبات غير الوظيفية</h2><ul class="text-sm space-y-1.5 list-disc pr-5"><li v-for="x in pr.nonFunctional" :key="x">{{ x }}</li></ul></div>
    </section>
    <MermaidDiagram v-else-if="tab === 'erd'" :code="pr.erd" />
    <MermaidDiagram v-else-if="tab === 'architecture'" :code="pr.architecture" />
    <CodeFileView v-else-if="tab === 'folders'" :file="{ path: 'project structure', lang: 'text', code: pr.folders }" />
    <ol v-else-if="tab === 'roadmap'" class="space-y-2">
      <li v-for="(s, i) in pr.roadmap" :key="i" class="card p-3 flex gap-3 items-center"><span class="w-7 h-7 grid place-items-center rounded-sm bg-brand text-accent font-mono text-sm shrink-0">{{ i + 1 }}</span>{{ s }}</li>
    </ol>
    <section v-else-if="tab === 'implementation'" class="space-y-6">
      <div v-for="(s, i) in pr.implementation" :key="i" class="space-y-2">
        <h2 class="font-semibold text-lg"><span class="font-mono text-accent">{{ i + 1 }}.</span> {{ s.title }}</h2>
        <p class="text-sm text-muted leading-relaxed">{{ s.detail }}</p>
        <CodeFileView v-for="(f, j) in s.files ?? []" :key="j" :file="f" />
      </div>
    </section>
    <CodeFileView v-else-if="tab === 'testing'" :file="pr.testing" />
    <section v-else class="grid md:grid-cols-2 gap-4">
      <div class="card p-4"><h2 class="font-semibold mb-2">الأمان</h2><ul class="text-sm space-y-1.5 list-disc pr-5"><li v-for="x in pr.security" :key="x">{{ x }}</li></ul></div>
      <div class="card p-4"><h2 class="font-semibold mb-2">النشر</h2><ol class="text-sm space-y-1.5 list-decimal pr-5"><li v-for="x in pr.deployment" :key="x" dir="auto">{{ x }}</li></ol></div>
    </section>
  </div>
</template>
