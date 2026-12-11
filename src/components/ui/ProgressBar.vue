<script setup lang="ts">
defineProps<{ value: number; label?: string }>()
</script>
<template>
  <div>
    <div v-if="label" class="flex justify-between text-xs text-muted mb-1"><span>{{ label }}</span><span class="font-mono">{{ value }}%</span></div>
    <div class="h-1.5 bg-bg rounded-sm overflow-hidden" role="progressbar" :aria-valuenow="value" aria-valuemin="0" aria-valuemax="100">
      <div class="h-full bg-accent transition-all duration-500" :style="{ width: value + '%' }" />
    </div>
  </div>
</template>
