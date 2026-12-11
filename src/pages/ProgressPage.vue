<script setup lang="ts">
import { computed, ref } from 'vue'
import { Bookmark, NotebookPen, Award, ClipboardCheck, Trash2, Code2 } from 'lucide-vue-next'
import { useProgress, badgeDefs } from '@/stores/progress'
import { modules, moduleById } from '@/data/modules'
import { lessonById } from '@/data/lessons'
import { challengeById } from '@/data/challenges'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
const p = useProgress()
const confirming = ref(false)
const notes = computed(() => Object.entries(p.s.notes).filter(([id]) => lessonById[id]))
const label = (k: string) => k === 'final' ? 'الاختبار النهائي' : k.startsWith('module:') ? `وحدة: ${moduleById[k.slice(7)]?.titleAr}` : `درس: ${lessonById[k.slice(7)]?.titleAr ?? k}`
</script>
<template>
  <div class="space-y-6">
    <header class="flex flex-wrap items-end gap-3">
      <div class="flex-1"><h1 class="text-2xl font-bold">تقدمي</h1><p class="text-muted mt-1">يُحفظ كل شيء محليًا في هذا المتصفح (LocalStorage).</p></div>
      <button v-if="!confirming" class="btn-danger" @click="confirming = true"><Trash2 :size="15" /> مسح التقدم</button>
      <div v-else class="flex items-center gap-2 text-sm" role="alert"><span>سيُحذف كل التقدم والملاحظات والأوسمة. متأكد؟</span>
        <button class="btn-danger" @click="p.reset(); confirming = false">نعم، احذف</button><button class="btn-ghost" @click="confirming = false">إلغاء</button></div>
    </header>
    <section class="card p-5 grid md:grid-cols-[220px_1fr] gap-6">
      <div class="text-center"><div class="text-5xl font-bold">{{ p.percent }}%</div><div class="text-sm text-muted mt-1">{{ p.completedCount }}/{{ p.totalAvailable }} درس · 🔥 {{ p.streak }} يوم</div>
        <div class="chip mt-2 !text-accent">{{ p.skill.label }} · {{ p.skill.p }} نقطة</div></div>
      <div class="grid sm:grid-cols-2 gap-3"><div v-for="m in modules" :key="m.id"><ProgressBar :value="p.moduleProgress(m.id).percent" :label="`${m.number} ${m.titleAr}`" /></div></div>
    </section>
    <section><h2 class="h-section"><Award :size="18" class="text-accent" /> الأوسمة ({{ p.s.earnedBadges.length }}/{{ badgeDefs.length }})</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
        <div v-for="b in badgeDefs" :key="b.id" class="card p-4 text-center" :class="!p.s.earnedBadges.includes(b.id) && 'opacity-40 grayscale'">
          <div class="w-12 h-12 mx-auto grid place-items-center rounded-sm" :class="p.s.earnedBadges.includes(b.id) ? 'bg-accent text-on-accent' : 'bg-surface-2 text-muted'"><AppIcon :name="b.icon" :size="22" /></div>
          <div class="font-semibold text-sm mt-2">{{ b.title }}</div><div class="text-xs text-muted">{{ b.desc }}</div></div>
      </div></section>
    <div class="grid lg:grid-cols-2 xl:grid-cols-4 gap-4">
      <section class="card p-5"><h2 class="h-section"><Bookmark :size="18" class="text-accent" /> المحفوظات</h2>
        <ul v-if="p.s.bookmarks.length" class="space-y-1.5"><li v-for="id in p.s.bookmarks" :key="id"><RouterLink v-if="lessonById[id]" :to="`/lessons/${id}`" class="text-sm hover:text-accent">{{ lessonById[id].titleAr }}</RouterLink></li></ul>
        <p v-else class="text-sm text-muted">لا توجد محفوظات.</p></section>
      <section class="card p-5"><h2 class="h-section"><ClipboardCheck :size="18" class="text-accent" /> الاختبارات</h2>
        <ul v-if="Object.keys(p.s.quizzes).length" class="space-y-1.5 text-sm"><li v-for="(q, k) in p.s.quizzes" :key="k" class="flex justify-between gap-2"><span class="truncate">{{ label(String(k)) }}</span><b :class="q.score === q.total ? 'text-ok' : ''">{{ q.score }}/{{ q.total }}</b></li></ul>
        <p v-else class="text-sm text-muted">لم تُجرِ أي اختبار.</p></section>
      <section class="card p-5"><h2 class="h-section"><Code2 :size="18" class="text-accent" /> التحديات</h2>
        <ul v-if="p.s.challenges.length" class="space-y-1.5 text-sm"><li v-for="id in p.s.challenges" :key="id"><RouterLink :to="`/playground/${id}`" class="hover:text-accent">✓ {{ challengeById[id]?.title ?? id }}</RouterLink></li></ul>
        <p v-else class="text-sm text-muted">لم تحل أي تحدٍ بعد.</p></section>
      <section class="card p-5"><h2 class="h-section"><NotebookPen :size="18" class="text-accent" /> ملاحظاتي</h2>
        <ul v-if="notes.length" class="space-y-3"><li v-for="[id, text] in notes" :key="id"><RouterLink :to="`/lessons/${id}`" class="text-sm font-semibold hover:text-accent">{{ lessonById[id].titleAr }}</RouterLink><p class="text-xs text-muted line-clamp-3 whitespace-pre-line">{{ text }}</p></li></ul>
        <p v-else class="text-sm text-muted">اكتب ملاحظاتك أسفل أي درس.</p></section>
    </div>
  </div>
</template>
