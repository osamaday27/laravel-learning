<script setup lang="ts">
import { watch } from 'vue'
import { Award } from 'lucide-vue-next'
import { useProgress } from '@/stores/progress'
const p = useProgress()
watch(() => p.newBadge, b => { if (b) setTimeout(() => { p.newBadge = null }, 4000) })
</script>
<template>
  <Transition name="fade">
    <div v-if="p.newBadge" role="status" class="fixed bottom-5 left-5 z-50 card p-4 flex items-center gap-3 shadow-2xl !border-accent">
      <div class="w-10 h-10 grid place-items-center bg-accent text-on-accent rounded-sm"><Award :size="20" /></div>
      <div><div class="text-xs text-accent">وسام جديد!</div><div class="font-semibold">{{ p.newBadge.title }}</div><div class="text-xs text-muted">{{ p.newBadge.desc }}</div></div>
    </div>
  </Transition>
</template>
