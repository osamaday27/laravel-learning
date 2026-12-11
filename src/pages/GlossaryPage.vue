<script setup lang="ts">
import { computed, ref } from 'vue'
import { glossary } from '@/data/glossary'
const q = ref('')
const items = computed(() => { const s = q.value.trim().toLowerCase(); return s ? glossary.filter(t => [t.en, t.ar, t.def ?? ''].some(x => x.toLowerCase().includes(s))) : glossary })
const letters = computed(() => [...new Set(items.value.map(t => t.en[0].toUpperCase()))])
const go = (l: string) => document.getElementById(`g-${l}`)?.scrollIntoView({ behavior: 'smooth' })
</script>
<template>
  <div class="space-y-5">
    <header><h1 class="text-2xl font-bold">المصطلحات التقنية <span class="text-muted text-base font-normal">Glossary</span></h1>
      <p class="text-muted mt-1">{{ glossary.length }} مصطلحًا: الاسم الإنجليزي والمقابل العربي ورابط للدرس.</p></header>
    <input v-model="q" class="input max-w-md" placeholder="ابحث بالعربية أو الإنجليزية…" aria-label="بحث في المصطلحات" />
    <nav class="flex flex-wrap gap-1 ltr" aria-label="الحروف"><button v-for="l in letters" :key="l" type="button" class="kbd hover:text-accent" @click="go(l)">{{ l }}</button></nav>
    <div v-for="l in letters" :id="`g-${l}`" :key="l" class="scroll-mt-20">
      <h2 class="font-mono text-accent text-lg mb-2">{{ l }}</h2>
      <div class="grid md:grid-cols-2 gap-2">
        <div v-for="t in items.filter(x => x.en[0].toUpperCase() === l)" :key="t.en" class="card p-3">
          <div class="flex items-center justify-between gap-2"><span class="term">{{ t.en }}</span><span class="font-semibold text-sm">{{ t.ar }}</span></div>
          <p v-if="t.def" class="text-sm text-muted mt-1.5">{{ t.def }}</p>
          <RouterLink v-if="t.lessonId" :to="`/lessons/${t.lessonId}`" class="text-xs text-accent mt-1 inline-block">← {{ t.lessonTitle }}</RouterLink>
        </div>
      </div>
    </div>
    <p v-if="!items.length" class="text-muted">لا توجد نتائج.</p>
  </div>
</template>
