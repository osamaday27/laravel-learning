<script setup lang="ts">
import { computed } from 'vue'
import { FileCode2, Layers, Database, ShieldCheck, FileCheck, Zap, Mountain, Webhook, Boxes, ListOrdered, FlaskConical,
  Footprints, BookOpen, Target, Code2, Package, Flame, Circle } from 'lucide-vue-next'
const map: Record<string, unknown> = { FileCode2, Layers, Database, ShieldCheck, FileCheck, Zap, Mountain, Webhook, Boxes, ListOrdered, FlaskConical, Footprints, BookOpen, Target, Code2, Package, Flame }
const props = defineProps<{ name: string; size?: number }>()
const comp = computed(() => map[props.name] ?? Circle)
</script>
<template><component :is="comp" :size="size ?? 18" aria-hidden="true" /></template>
