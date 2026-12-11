<script setup lang="ts">
import { difficultyLabel } from '@/data/modules'
defineProps<{ level: string }>()
const color: Record<string, string> = { beginner: 'text-ok', intermediate: 'text-warn', advanced: 'text-bad' }
</script>
<template><span class="chip" :class="color[level]">{{ difficultyLabel[level] }}</span></template>
