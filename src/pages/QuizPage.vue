<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { moduleById } from '@/data/modules'
import { moduleQuestions, finalQuestions, shuffle } from '@/data/quizzes'
import { useProgress } from '@/stores/progress'
import QuizRunner from '@/components/quizzes/QuizRunner.vue'
import NotFoundPage from './NotFoundPage.vue'
const route = useRoute()
const p = useProgress()
const id = computed(() => route.params.id as string)
const isFinal = computed(() => id.value === 'final')
const questions = computed(() => (isFinal.value ? finalQuestions(25) : shuffle(moduleQuestions(id.value))))
const title = computed(() => (isFinal.value ? 'الاختبار النهائي الشامل' : `اختبار نهاية وحدة: ${moduleById[id.value]?.titleAr ?? ''}`))
</script>
<template>
  <NotFoundPage v-if="!questions.length" />
  <div v-else class="max-w-3xl mx-auto space-y-4">
    <header><h1 class="text-2xl font-bold">{{ title }}</h1><p class="text-muted text-sm mt-1">{{ questions.length }} سؤالًا · تختبر الفهم والتطبيق لا الحفظ.</p></header>
    <QuizRunner :key="id" :questions="questions" @finish="(s, n) => p.recordQuiz(isFinal ? 'final' : `module:${id}`, title, s, n)" />
  </div>
</template>
