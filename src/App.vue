<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppTopbar from '@/components/layout/AppTopbar.vue'
import BadgeToast from '@/components/ui/BadgeToast.vue'

const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <div class="min-h-screen flex overflow-x-clip">
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:right-2 btn-primary z-50">تخطَّ إلى المحتوى</a>
    <AppSidebar :open="open" @close="open = false" />
    <div class="flex-1 min-w-0 flex flex-col">
      <AppTopbar @menu="open = !open" />
      <main id="main" class="flex-1 p-4 md:p-6 max-w-[1400px] w-full mx-auto">
        <RouterView v-slot="{ Component }">
          <Transition name="fade" mode="out-in"><component :is="Component" :key="route.path" /></Transition>
        </RouterView>
      </main>
    </div>
    <BadgeToast />
  </div>
</template>
