<script setup lang="ts">
import { LayoutDashboard, Map, Package, FolderKanban, Code2, Workflow, ClipboardCheck, Trophy, BookA, X, Zap } from 'lucide-vue-next'
import { useProgress } from '@/stores/progress'
defineProps<{ open: boolean }>()
defineEmits<{ close: [] }>()
const p = useProgress()
const nav = [
  { to: '/', label: 'لوحة التحكم', icon: LayoutDashboard },
  { to: '/roadmap', label: 'خارطة التعلم', icon: Map },
  { to: '/roadmap#livewire', label: 'أكاديمية Livewire', icon: Zap, exact: true },
  { to: '/packages', label: 'مكتبة الحزم', icon: Package },
  { to: '/projects', label: 'المشاريع العملية', icon: FolderKanban },
  { to: '/playground', label: 'ساحة الكود', icon: Code2 },
  { to: '/diagrams', label: 'المخططات التفاعلية', icon: Workflow },
  { to: '/quizzes', label: 'الاختبارات', icon: ClipboardCheck },
  { to: '/progress', label: 'تقدمي', icon: Trophy },
  { to: '/glossary', label: 'المصطلحات', icon: BookA },
]
</script>
<template>
  <div v-if="open" class="fixed inset-0 bg-black/50 z-30 lg:hidden" @click="$emit('close')" />
  <aside class="fixed lg:sticky top-0 right-0 h-screen w-64 shrink-0 bg-surface border-l border-line z-40 flex flex-col transition-transform duration-200"
    :class="open ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'" aria-label="التنقل الرئيسي">
    <div class="h-16 px-4 flex items-center gap-3 border-b border-line">
      <div class="w-9 h-9 grid place-items-center bg-brand rounded-sm">
        <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true"><path d="M8 9v14h8M16 9l8 7-8 7" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="square"/></svg>
      </div>
      <div class="leading-tight">
        <div class="font-bold text-sm">Laravel Engineering</div>
        <div class="text-xs text-muted">Academy</div>
      </div>
      <button class="lg:hidden ms-auto btn-ghost !p-1.5" aria-label="إغلاق القائمة" @click="$emit('close')"><X :size="16" /></button>
    </div>
    <nav class="flex-1 overflow-y-auto p-2 space-y-0.5">
      <RouterLink v-for="n in nav" :key="n.to" :to="n.to" custom v-slot="{ navigate, href, isActive, isExactActive }">
        <a :href="href" @click="navigate" class="flex items-center gap-3 px-3 py-2 rounded-sm text-sm transition-colors border-r-2"
          :class="(n.to === '/' || n.exact ? isExactActive && (!n.exact || $route.hash === '#livewire') : isActive) ? 'bg-surface-2 border-accent text-fg font-semibold' : 'border-transparent text-muted hover:text-fg hover:bg-surface-2/60'">
          <component :is="n.icon" :size="17" /><span class="flex-1">{{ n.label }}</span>
        </a>
      </RouterLink>
    </nav>
    <div class="p-4 border-t border-line">
      <div class="flex justify-between text-xs text-muted mb-1.5"><span>التقدم الكلي</span><span class="font-mono">{{ p.percent }}%</span></div>
      <div class="h-1.5 bg-bg rounded-sm overflow-hidden"><div class="h-full bg-accent transition-all" :style="{ width: p.percent + '%' }" /></div>
      <div class="text-xs text-muted mt-2 flex justify-between"><span>🔥 {{ p.streak }} يوم</span><span>{{ p.skill.label }}</span></div>
    </div>
  </aside>
</template>
