<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, BookOpenCheck, Flame, GraduationCap, Activity, History, Bookmark, FolderKanban, Package, Target } from 'lucide-vue-next'
import { useProgress } from '@/stores/progress'
import { modules, moduleById } from '@/data/modules'
import { lessonById } from '@/data/lessons'
import { projects } from '@/data/projects'
import { packages } from '@/data/packages'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import DifficultyChip from '@/components/ui/DifficultyChip.vue'

const p = useProgress()
const continueId = computed(() => (p.s.lastLesson && !p.isDone(p.s.lastLesson) ? p.s.lastLesson : p.nextLesson?.id))
const maxWeek = computed(() => Math.max(1, ...p.weekly.map(w => w.count)))
const recent = computed(() => p.s.recent.map(id => lessonById[id]).filter(l => l?.content).slice(0, 5))
const bookmarks = computed(() => p.s.bookmarks.map(id => lessonById[id]).filter(Boolean).slice(0, 5))
const skillPct = computed(() => p.skill.next ? Math.min(100, Math.round(p.skill.p / p.skill.next * 100)) : 100)
const ago = (t: number) => { const m = Math.round((Date.now() - t) / 60000); if (m < 1) return 'الآن'; if (m < 60) return `منذ ${m} د`; const h = Math.round(m / 60); return h < 24 ? `منذ ${h} س` : `منذ ${Math.round(h / 24)} يوم` }
</script>

<template>
  <div class="space-y-6">
    <section class="card p-6 relative overflow-hidden !bg-deep">
      <div class="absolute -left-16 -top-16 w-72 h-72 rounded-full bg-accent/5 blur-2xl" />
      <div class="relative grid md:grid-cols-[1fr_280px] gap-6 items-center">
        <div>
          <p class="text-accent text-sm"><span dir="ltr">Laravel 12 · Livewire 3 · PHP 8.2+</span></p>
          <h1 class="text-2xl md:text-3xl font-bold mt-1">أهلًا بك في أكاديمية هندسة Laravel</h1>
          <p class="text-muted mt-2 leading-relaxed max-w-2xl">من أساسيات PHP حتى تصميم وتأمين واختبار تطبيقات Laravel الاحترافية: دروس تشرح <b class="text-fg">لماذا ومتى ومتى لا</b>، كود حقيقي مشروح سطرًا بسطر، مخططات تفاعلية، ومشاريع عملية.</p>
          <div class="flex flex-wrap gap-2 mt-4">
            <RouterLink v-if="continueId" :to="`/lessons/${continueId}`" class="btn-primary">{{ p.completedCount ? 'تابع التعلم' : 'ابدأ أول درس' }} <ArrowLeft :size="16" /></RouterLink>
            <RouterLink to="/roadmap" class="btn-ghost">خارطة التعلم</RouterLink>
            <RouterLink to="/playground" class="btn-ghost">ساحة الكود</RouterLink>
          </div>
        </div>
        <div class="card bg-bg p-4">
          <div class="flex items-baseline justify-between"><span class="text-xs text-muted">التقدم الكلي</span><span class="text-xs text-muted">{{ p.completedCount }}/{{ p.totalAvailable }} درس</span></div>
          <div class="text-4xl font-bold mt-1">{{ p.percent }}%</div>
          <ProgressBar :value="p.percent" class="mt-2" />
          <div class="mt-4 flex items-center gap-2"><GraduationCap :size="18" class="text-accent" /><span class="text-sm">المستوى: <b>{{ p.skill.label }}</b> <span class="text-muted text-xs">({{ p.skill.ar }})</span></span></div>
          <ProgressBar :value="skillPct" class="mt-2" />
          <div class="text-[11px] text-muted mt-1">{{ p.skill.p }} نقطة{{ p.skill.next ? ` — المستوى التالي عند ${p.skill.next}` : '' }}</div>
        </div>
      </div>
    </section>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div v-for="s in [
        { label: 'دروس مكتملة', value: p.completedCount, icon: BookOpenCheck },
        { label: 'تحديات محلولة', value: p.s.challenges.length, icon: Target },
        { label: 'أيام متتالية', value: p.streak, icon: Flame },
        { label: 'حزم مقروءة', value: `${p.s.packagesRead.length}/${packages.length}`, icon: Package },
      ]" :key="s.label" class="card p-4 flex items-center gap-3">
        <div class="w-10 h-10 grid place-items-center bg-surface-2 text-accent rounded-sm"><component :is="s.icon" :size="19" /></div>
        <div><div class="text-2xl font-bold">{{ s.value }}</div><div class="text-xs text-muted">{{ s.label }}</div></div>
      </div>
    </section>

    <div class="grid lg:grid-cols-3 gap-6">
      <section class="lg:col-span-2 space-y-6">
        <div v-if="p.nextLesson" class="card p-5">
          <h2 class="h-section"><Target :size="18" class="text-accent" /> الدرس الموصى به</h2>
          <RouterLink :to="`/lessons/${p.nextLesson.id}`" class="flex items-center gap-4 p-4 bg-bg border border-line rounded-sm hover:border-accent transition-colors group">
            <div class="w-11 h-11 grid place-items-center bg-brand text-accent rounded-sm"><AppIcon :name="moduleById[p.nextLesson.module].icon" /></div>
            <div class="flex-1 min-w-0"><div class="font-semibold">{{ p.nextLesson.titleAr }}</div><div class="text-xs text-muted ltr text-right truncate">{{ p.nextLesson.title }}</div></div>
            <DifficultyChip :level="p.nextLesson.difficulty" /><span class="chip">{{ p.nextLesson.minutes }} د</span>
            <ArrowLeft :size="18" class="text-muted group-hover:text-accent group-hover:-translate-x-1 transition" />
          </RouterLink>
        </div>

        <div class="card p-5">
          <h2 class="h-section"><AppIcon :name="p.currentModule.icon" class="text-accent" /> المسار الحالي: {{ p.currentModule.titleAr }}</h2>
          <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-2">
            <RouterLink v-for="m in modules" :key="m.id" :to="`/roadmap#${m.id}`" class="p-3 border rounded-sm hover:border-accent transition-colors"
              :class="m.id === p.currentModule.id ? 'border-accent bg-accent-soft' : 'border-line bg-bg'">
              <div class="flex items-center gap-2 text-sm"><span class="font-mono text-accent text-xs">{{ m.number }}</span><span class="truncate">{{ m.titleAr }}</span></div>
              <ProgressBar :value="p.moduleProgress(m.id).percent" class="mt-2" />
            </RouterLink>
          </div>
        </div>

        <div class="card p-5">
          <h2 class="h-section"><Activity :size="18" class="text-accent" /> النشاط الأسبوعي</h2>
          <div class="flex items-end gap-2 h-32" role="img" :aria-label="'نشاط آخر 7 أيام: ' + p.weekly.map(w => w.count).join('، ')">
            <div v-for="w in p.weekly" :key="w.day" class="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <span class="text-xs text-muted">{{ w.count || '' }}</span>
              <div class="w-full rounded-t-sm transition-all" :class="w.count ? 'bg-accent' : 'bg-surface-2'" :style="{ height: Math.max(4, w.count / maxWeek * 100) + '%' }" />
              <span class="text-[11px] text-muted">{{ w.label }}</span>
            </div>
          </div>
        </div>

        <div class="card p-5">
          <h2 class="h-section"><FolderKanban :size="18" class="text-accent" /> المشاريع العملية</h2>
          <div class="grid sm:grid-cols-3 gap-2">
            <RouterLink v-for="pr in projects" :key="pr.id" :to="`/projects/${pr.id}`" class="p-3 border border-line bg-bg rounded-sm hover:border-accent">
              <div class="font-mono text-xs text-accent">PROJECT {{ pr.number }}</div><div class="font-semibold text-sm mt-1">{{ pr.titleAr }}</div>
              <div class="text-xs mt-1" :class="p.s.projectsOpened.includes(pr.id) ? 'text-ok' : 'text-muted'">{{ p.s.projectsOpened.includes(pr.id) ? 'تم الاطلاع ✓' : 'لم يُفتح بعد' }}</div>
            </RouterLink>
          </div>
        </div>
      </section>

      <aside class="space-y-6">
        <div class="card p-5">
          <h2 class="h-section"><Package :size="18" class="text-accent" /> تقدم مكتبة الحزم</h2>
          <ProgressBar :value="p.packagePercent" :label="`${p.s.packagesRead.length} من ${packages.length} حزمة`" />
          <RouterLink to="/packages" class="btn-ghost w-full mt-3">تصفح الحزم</RouterLink>
        </div>
        <div class="card p-5">
          <h2 class="h-section"><History :size="18" class="text-accent" /> آخر الدروس المفتوحة</h2>
          <ul v-if="recent.length" class="space-y-1.5"><li v-for="l in recent" :key="l.id"><RouterLink :to="`/lessons/${l.id}`" class="text-sm hover:text-accent flex gap-2"><span :class="p.isDone(l.id) ? 'text-ok' : 'text-muted'">{{ p.isDone(l.id) ? '✓' : '•' }}</span>{{ l.titleAr }}</RouterLink></li></ul>
          <p v-else class="text-sm text-muted">لم تفتح أي درس بعد.</p>
        </div>
        <div class="card p-5">
          <h2 class="h-section"><Bookmark :size="18" class="text-accent" /> المحفوظات</h2>
          <ul v-if="bookmarks.length" class="space-y-1.5"><li v-for="l in bookmarks" :key="l.id"><RouterLink :to="`/lessons/${l.id}`" class="text-sm hover:text-accent">{{ l.titleAr }}</RouterLink></li></ul>
          <p v-else class="text-sm text-muted">احفظ الدروس المهمة بزر "حفظ" داخل الدرس.</p>
        </div>
        <div class="card p-5">
          <h2 class="h-section">آخر الأنشطة</h2>
          <ul v-if="p.s.activity.length" class="space-y-2.5">
            <li v-for="(a, i) in p.s.activity.slice(0, 6)" :key="i" class="text-sm flex gap-2"><span class="w-1.5 h-1.5 mt-2.5 rounded-full bg-accent shrink-0" />
              <div><RouterLink v-if="a.link" :to="a.link" class="hover:text-accent">{{ a.label }}</RouterLink><span v-else>{{ a.label }}</span><div class="text-xs text-muted">{{ ago(a.at) }}</div></div></li>
          </ul>
          <p v-else class="text-sm text-muted">لا يوجد نشاط بعد.</p>
        </div>
      </aside>
    </div>
  </div>
</template>
