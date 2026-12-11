<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCircle2, Circle, Lock, Bookmark, Hammer } from 'lucide-vue-next'
import { modules, lessonMetaById, difficultyLabel } from '@/data/modules'
import { isAvailable } from '@/data/lessons'
import { useProgress } from '@/stores/progress'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import DifficultyChip from '@/components/ui/DifficultyChip.vue'

const p = useProgress()
const route = useRoute()
const moduleFilter = ref('all')
const diffFilter = ref('all')
const onlyAvailable = ref(false)
const shown = computed(() => modules
  .filter(m => moduleFilter.value === 'all' || m.id === moduleFilter.value)
  .map(m => ({ ...m, items: m.lessons.map(id => lessonMetaById[id])
    .filter(l => (diffFilter.value === 'all' || l.difficulty === diffFilter.value) && (!onlyAvailable.value || isAvailable(l.id))) }))
  .filter(m => m.items.length))
const totals = computed(() => ({ all: modules.reduce((n, m) => n + m.lessons.length, 0), avail: modules.reduce((n, m) => n + m.lessons.filter(isAvailable).length, 0) }))

async function scrollToHash() { await nextTick(); if (route.hash) document.querySelector(route.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
onMounted(scrollToHash)
watch(() => route.hash, scrollToHash)
</script>

<template>
  <div class="space-y-6">
    <header class="flex flex-wrap items-end gap-4">
      <div class="flex-1 min-w-60">
        <h1 class="text-2xl font-bold">خارطة التعلم <span class="text-muted text-base font-normal">Learning Roadmap</span></h1>
        <p class="text-muted mt-1">11 وحدة و {{ totals.all }} موضوعًا؛ {{ totals.avail }} درسًا مكتمل المحتوى الآن. الدروس المقفلة محتواها قيد الإعداد.</p>
      </div>
      <label class="text-sm"><span class="block text-xs text-muted mb-1">الوحدة</span>
        <select v-model="moduleFilter" class="input !w-56"><option value="all">كل الوحدات</option><option v-for="m in modules" :key="m.id" :value="m.id">{{ m.number }} — {{ m.titleAr }}</option></select></label>
      <label class="text-sm"><span class="block text-xs text-muted mb-1">المستوى</span>
        <select v-model="diffFilter" class="input !w-36"><option value="all">الكل</option><option v-for="(v, k) in difficultyLabel" :key="k" :value="k">{{ v }}</option></select></label>
      <label class="text-sm flex items-center gap-2 h-10"><input v-model="onlyAvailable" type="checkbox" class="accent-[var(--accent)]" /> المتاح فقط</label>
    </header>

    <section v-for="m in shown" :id="m.id" :key="m.id" class="card p-5 scroll-mt-20">
      <div class="flex flex-wrap items-start gap-4 mb-4">
        <div class="w-11 h-11 grid place-items-center rounded-sm shrink-0" :class="m.id === 'livewire' ? 'bg-accent text-on-accent' : 'bg-brand text-accent'"><AppIcon :name="m.icon" /></div>
        <div class="flex-1 min-w-60">
          <div class="text-xs font-mono text-accent">MODULE {{ m.number }}<span v-if="m.id === 'livewire'" class="chip !text-accent !border-accent ms-2">الأهم</span></div>
          <h2 class="text-lg font-bold">{{ m.titleAr }} <span class="text-sm text-muted font-normal">{{ m.title }}</span></h2>
          <p class="text-sm text-muted mt-1">{{ m.description }}</p>
        </div>
        <div class="w-48"><ProgressBar :value="p.moduleProgress(m.id).percent" :label="`${p.moduleProgress(m.id).done}/${p.moduleProgress(m.id).total} متاح`" /></div>
      </div>
      <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-2">
        <template v-for="l in m.items" :key="l.id">
          <RouterLink v-if="isAvailable(l.id)" :to="`/lessons/${l.id}`" class="flex items-center gap-3 p-3 border rounded-sm transition-all hover:border-accent hover:-translate-y-px"
            :class="p.isDone(l.id) ? 'border-ok/40 bg-ok/5' : 'border-line bg-bg'">
            <CheckCircle2 v-if="p.isDone(l.id)" :size="18" class="text-ok shrink-0" /><Circle v-else :size="18" class="text-muted shrink-0" />
            <div class="flex-1 min-w-0"><div class="text-sm font-medium truncate">{{ l.titleAr }}</div><div class="text-xs text-muted ltr text-right truncate">{{ l.title }}</div></div>
            <Bookmark v-if="p.s.bookmarks.includes(l.id)" :size="14" class="text-accent shrink-0" /><DifficultyChip :level="l.difficulty" />
          </RouterLink>
          <div v-else class="flex items-center gap-3 p-3 border border-dashed border-line rounded-sm opacity-55">
            <Lock :size="16" class="text-muted shrink-0" />
            <div class="flex-1 min-w-0"><div class="text-sm truncate">{{ l.titleAr }}</div><div class="text-xs text-muted ltr text-right truncate">{{ l.title }}</div></div>
            <span class="chip">قيد الإعداد</span>
          </div>
        </template>
      </div>
      <div v-if="m.project" class="mt-3 flex items-center gap-2 text-sm p-3 bg-bg border border-line rounded-sm">
        <Hammer :size="16" class="text-accent shrink-0" /><b>المشروع العملي:</b><span class="flex-1">{{ m.project.title }}</span>
        <RouterLink v-if="m.project.link" :to="m.project.link" class="text-accent text-xs">افتح ←</RouterLink>
      </div>
    </section>
  </div>
</template>
