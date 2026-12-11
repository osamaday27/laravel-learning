<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Menu, Search, Sun, Moon, ChevronLeft } from 'lucide-vue-next'
import { useTheme } from '@/composables/useTheme'
import { lessonById } from '@/data/lessons'
import { moduleById } from '@/data/modules'
import { packageById } from '@/data/packages'
import { projectById } from '@/data/projects'
import { challengeById } from '@/data/challenges'
import { diagramById } from '@/data/diagrams'

defineEmits<{ menu: [] }>()
const { theme, toggle } = useTheme()
const route = useRoute()
const router = useRouter()
const q = ref('')
function submit() { if (q.value.trim()) router.push({ path: '/search', query: { q: q.value.trim() } }) }

const crumbs = computed(() => {
  const c: { label: string; to?: string }[] = [{ label: 'الرئيسية', to: '/' }]
  const id = route.params.id as string
  switch (route.name) {
    case 'lesson': { const l = lessonById[id]; if (l) { c.push({ label: 'خارطة التعلم', to: '/roadmap' }, { label: moduleById[l.module].titleAr, to: `/roadmap#${l.module}` }, { label: l.titleAr }) } break }
    case 'package': c.push({ label: 'مكتبة الحزم', to: '/packages' }, { label: packageById[id]?.name ?? id }); break
    case 'project': c.push({ label: 'المشاريع', to: '/projects' }, { label: projectById[id]?.titleAr ?? id }); break
    case 'challenge': c.push({ label: 'ساحة الكود', to: '/playground' }, { label: challengeById[id]?.title ?? id }); break
    case 'diagram': c.push({ label: 'المخططات', to: '/diagrams' }, { label: diagramById[id]?.title ?? id }); break
    case 'quiz': c.push({ label: 'الاختبارات', to: '/quizzes' }, { label: id === 'final' ? 'الاختبار النهائي' : moduleById[id]?.titleAr ?? id }); break
    case 'dashboard': break
    default: c.push({ label: (route.meta.title as string) ?? '' })
  }
  return c
})
</script>
<template>
  <header class="h-16 sticky top-0 z-20 bg-bg/90 backdrop-blur border-b border-line px-4 md:px-6 flex items-center gap-3">
    <button class="lg:hidden btn-ghost !p-2" aria-label="فتح القائمة" @click="$emit('menu')"><Menu :size="18" /></button>
    <nav aria-label="مسار التنقل" class="hidden md:flex items-center gap-1 text-sm text-muted min-w-0">
      <template v-for="(c, i) in crumbs" :key="i">
        <ChevronLeft v-if="i" :size="14" class="shrink-0" />
        <RouterLink v-if="c.to" :to="c.to" class="hover:text-fg truncate">{{ c.label }}</RouterLink>
        <span v-else class="text-fg truncate">{{ c.label }}</span>
      </template>
    </nav>
    <form class="ms-auto relative w-full max-w-xs" role="search" @submit.prevent="submit">
      <Search :size="15" class="absolute top-1/2 -translate-y-1/2 right-3 text-muted" />
      <input v-model="q" class="input !pr-9" placeholder="ابحث: درس، حزمة، مصطلح…" aria-label="بحث" />
    </form>
    <button class="btn-ghost !p-2" :aria-label="theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'" @click="toggle">
      <Sun v-if="theme === 'dark'" :size="17" /><Moon v-else :size="17" />
    </button>
  </header>
</template>
