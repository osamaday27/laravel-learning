import { ref, watchEffect } from 'vue'

const KEY = 'lea:theme'
function initial(): 'dark' | 'light' {
  try { return (localStorage.getItem(KEY) as 'dark' | 'light') || 'dark' } catch { return 'dark' }
}
const theme = ref<'dark' | 'light'>(initial())

watchEffect(() => {
  document.documentElement.classList.toggle('dark', theme.value === 'dark')
  try { localStorage.setItem(KEY, theme.value) } catch { /* ignore */ }
})

export function useTheme() {
  const toggle = () => { theme.value = theme.value === 'dark' ? 'light' : 'dark' }
  return { theme, toggle }
}
