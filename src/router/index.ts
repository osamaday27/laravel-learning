import { createRouter, createWebHashHistory } from 'vue-router'

const page = (name: string) => () => import(`../pages/${name}.vue`)

export const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior: (to) => (to.hash ? { el: to.hash, top: 80 } : { top: 0 }),
  routes: [
    { path: '/', name: 'dashboard', component: page('DashboardPage'), meta: { title: 'لوحة التحكم' } },
    { path: '/roadmap', name: 'roadmap', component: page('RoadmapPage'), meta: { title: 'خارطة التعلم' } },
    { path: '/lessons/:id', name: 'lesson', component: page('LessonPage'), meta: { title: 'درس' } },
    { path: '/packages', name: 'packages', component: page('PackagesPage'), meta: { title: 'مكتبة الحزم' } },
    { path: '/packages/:id', name: 'package', component: page('PackagePage'), meta: { title: 'حزمة' } },
    { path: '/projects', name: 'projects', component: page('ProjectsPage'), meta: { title: 'أكاديمية المشاريع' } },
    { path: '/projects/:id', name: 'project', component: page('ProjectPage'), meta: { title: 'مشروع' } },
    { path: '/playground', name: 'playground', component: page('PlaygroundPage'), meta: { title: 'ساحة الكود' } },
    { path: '/playground/:id', name: 'challenge', component: page('PlaygroundPage'), meta: { title: 'ساحة الكود' } },
    { path: '/diagrams', name: 'diagrams', component: page('DiagramsPage'), meta: { title: 'المخططات التفاعلية' } },
    { path: '/diagrams/:id', name: 'diagram', component: page('DiagramsPage'), meta: { title: 'المخططات التفاعلية' } },
    { path: '/quizzes', name: 'quizzes', component: page('QuizzesPage'), meta: { title: 'الاختبارات' } },
    { path: '/quizzes/:id', name: 'quiz', component: page('QuizPage'), meta: { title: 'اختبار' } },
    { path: '/progress', name: 'progress', component: page('ProgressPage'), meta: { title: 'تقدمي' } },
    { path: '/glossary', name: 'glossary', component: page('GlossaryPage'), meta: { title: 'المصطلحات' } },
    { path: '/search', name: 'search', component: page('SearchPage'), meta: { title: 'البحث' } },
    { path: '/:pathMatch(.*)*', name: 'notfound', component: page('NotFoundPage'), meta: { title: 'غير موجود' } },
  ]
})
