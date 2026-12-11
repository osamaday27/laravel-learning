<script setup lang="ts">
import { computed, ref } from 'vue'
import { CheckCircle2, Lock, BadgeCheck } from 'lucide-vue-next'
import { categories, packages, plannedPackages } from '@/data/packages'
import { useProgress } from '@/stores/progress'
const p = useProgress()
const q = ref('')
const match = (s: string) => s.toLowerCase().includes(q.value.trim().toLowerCase())
const grouped = computed(() => categories.map(c => ({
  ...c,
  items: packages.filter(x => x.category === c.id && (!q.value || match(x.name) || match(x.what))),
  planned: plannedPackages.filter(x => x.category === c.id && (!q.value || match(x.name))),
})).filter(c => c.items.length || c.planned.length))
</script>
<template>
  <div class="space-y-6">
    <header class="flex flex-wrap items-end gap-4">
      <div class="flex-1 min-w-60"><h1 class="text-2xl font-bold">مكتبة الحزم <span class="text-muted text-base font-normal">Laravel Packages Library</span></h1>
        <p class="text-muted mt-1">لكل حزمة: ما هي، المشكلة، متى تستخدمها ومتى لا، التثبيت، الإعداد، الأوامر، الكود، مشروع مصغر، الأخطاء، الأمان، البدائل، والتوافق.</p></div>
      <input v-model="q" class="input !w-72" placeholder="ابحث عن حزمة…" aria-label="بحث في الحزم" />
    </header>
    <div class="card p-4 text-sm !border-warn/40 leading-relaxed">⚠ تحققنا من توافق الإصدارات من التوثيق الرسمي في <b>ديسمبر 2026</b>. الحزم تتطور باستمرار: راجع صفحة المتطلبات الرسمية قبل التثبيت، ولا تفترض أن كل حزمة تدعم Laravel 12 أو كل إصدار من Livewire.</div>
    <section v-for="c in grouped" :key="c.id">
      <h2 class="h-section">{{ c.titleAr }} <span class="text-sm text-muted font-normal">{{ c.title }}</span></h2>
      <p class="text-xs text-muted -mt-2 mb-3">تطبيق عملي: {{ c.application }}</p>
      <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
        <RouterLink v-for="x in c.items" :key="x.id" :to="`/packages/${x.id}`" class="card p-4 hover:border-accent transition-colors">
          <div class="flex items-center gap-2"><code class="ltr font-mono text-sm text-accent truncate">{{ x.name }}</code>
            <BadgeCheck v-if="x.official" :size="15" class="text-ok shrink-0" aria-label="حزمة رسمية" />
            <CheckCircle2 v-if="p.s.packagesRead.includes(x.id)" :size="15" class="text-ok ms-auto shrink-0" /></div>
          <p class="text-sm text-muted mt-2 leading-relaxed line-clamp-3">{{ x.what }}</p>
        </RouterLink>
        <div v-for="x in c.planned" :key="x.name" class="card p-4 border-dashed opacity-55 flex items-center gap-2"><Lock :size="14" /><code class="ltr font-mono text-sm">{{ x.name }}</code><span class="chip ms-auto">قيد الإعداد</span></div>
      </div>
    </section>
  </div>
</template>
