<script setup lang="ts">
import { ClipboardCheck, GraduationCap, Lock } from 'lucide-vue-next'
import { modules } from '@/data/modules'
import { moduleQuestions, quizModules } from '@/data/quizzes'
import { useProgress } from '@/stores/progress'
const p = useProgress()
const res = (id: string) => p.s.quizzes[`module:${id}`]
const hasQuiz = (id: string) => quizModules.some(m => m.id === id)
</script>
<template>
  <div class="space-y-6">
    <header><h1 class="text-2xl font-bold">الاختبارات والتقييم</h1>
      <p class="text-muted mt-1">اختيار من متعدد، صح/خطأ، سيناريوهات، وقراءة كود. كل إجابة معها شرح مفصل، مع إعادة الأسئلة الخاطئة وحفظ أفضل نتيجة.</p></header>
    <RouterLink to="/quizzes/final" class="card p-5 flex items-center gap-4 !border-accent hover:bg-surface-2 transition-colors">
      <div class="w-12 h-12 grid place-items-center bg-accent text-on-accent rounded-sm"><GraduationCap :size="22" /></div>
      <div class="flex-1"><div class="font-bold">الاختبار النهائي الشامل</div><p class="text-sm text-muted">25 سؤالًا موزعة على كل الوحدات المتاحة.</p></div>
      <span v-if="p.s.quizzes.final" class="chip">أفضل نتيجة {{ p.s.quizzes.final.score }}/{{ p.s.quizzes.final.total }}</span>
    </RouterLink>
    <h2 class="h-section">اختبارات نهاية الوحدات</h2>
    <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      <template v-for="m in modules" :key="m.id">
        <RouterLink v-if="hasQuiz(m.id)" :to="`/quizzes/${m.id}`" class="card p-5 hover:border-accent transition-colors">
          <div class="flex items-center gap-2"><ClipboardCheck :size="18" class="text-accent" /><span class="font-mono text-xs text-accent">{{ m.number }}</span><span class="font-semibold">{{ m.titleAr }}</span></div>
          <div class="text-sm text-muted mt-2">{{ moduleQuestions(m.id).length }} سؤالًا</div>
          <div v-if="res(m.id)" class="mt-1 text-sm">أفضل نتيجة: <b :class="res(m.id).score === res(m.id).total ? 'text-ok' : ''">{{ res(m.id).score }}/{{ res(m.id).total }}</b></div>
        </RouterLink>
        <div v-else class="card p-5 border-dashed opacity-55"><div class="flex items-center gap-2"><Lock :size="15" /><span class="font-mono text-xs">{{ m.number }}</span>{{ m.titleAr }}</div><div class="text-xs text-muted mt-2">يُفتح مع إضافة دروس الوحدة</div></div>
      </template>
    </div>
  </div>
</template>
