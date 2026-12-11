# Laravel Engineering Academy — أكاديمية هندسة Laravel

منصة تعليمية عربية (RTL) لتعلّم Laravel من الأساس حتى الهندسة المتقدمة، مع تركيز خاص على Livewire 3.
An Arabic-first (RTL) learning platform for Laravel, from fundamentals to advanced engineering, with a deep Livewire 3 track.

## Stack
Vue 3 + TypeScript + Vite · Tailwind CSS v4 · Pinia · Vue Router (hash mode) · Lucide icons · Mermaid (ERD) · Monaco Editor · LocalStorage.

## Fonts
- **Cairo**: Arabic text. **Inter**: English text. CSS stack: `"Inter", "Cairo", system-ui`.
- **JetBrains Mono**: code, with ligatures off so `->` and `=>` look exactly as you type them.
- All three fonts are bundled through `@fontsource` (no Google Fonts request), so they work offline.
- To change a font, edit `src/main.ts` (imports), `--font-sans` in `src/assets/main.css`, and `fontFamily` in `src/components/diagrams/MermaidDiagram.vue`.
- Never edit the built files in `dist/`. `npm run build` overwrites them.

## Commands
```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # vue-tsc
npm run validate   # content checks (notes ↔ lines, quiz answers, challenge starter fails / solution passes, links)
npm run build      # dist/ (relative base, works from any folder or static host)
npm run preview
```

## Content (as of December 2026)
| Section | Status |
|---|---|
| Lessons | 53 full lessons out of 82 topics in the roadmap (all 16 Livewire lessons are full). The rest are marked "قريبًا" (coming soon) and cannot be opened. |
| Packages | 15 packages with compatibility tables + 15 planned |
| Projects | 3 full projects (Blog, CRM, E-commerce) + 3 planned |
| Interactive diagrams | 10 |
| Code challenges | 9 |
| Quizzes | Per module + a 25-question final exam |

Every lesson follows the 13-step method: what it is, why, the problem it solves, internals, where it fits, a real-world example, terms, a diagram, code by file, the execution flow, expected output, common mistakes, security/performance, an exercise, and a quiz.

## Versions (verified December 2026)
- Laravel 12 is the baseline (PHP 8.2–8.5). It gets security fixes until Feb 2027. Laravel 13 is current.
- The academy teaches **Livewire 3**. **Livewire 4** is stable and installed by the Laravel 12 starter kit, and each lesson shows the differences in a "Version notes" box.
- Package compatibility is shown per version (e.g. Filament 4 ↔ Livewire 3, Filament 5 ↔ Livewire 4). Always check the official docs before installing.

## Code playground (important)
The playground does **not** run PHP or Laravel. It checks your code statically against patterns for each challenge, then shows the documented expected output and the steps to run the code locally in a real Laravel project. No code is sent to any server.

## Structure
```
src/
  data/        modules, lessons/*, packages, projects, diagrams, challenges, quizzes, glossary
  components/  layout, lessons (CodeFileView), diagrams (InteractiveDiagram, MermaidDiagram), quizzes, code-editor (Monaco)
  pages/       Dashboard, Roadmap, Lesson, Packages, Projects, Playground, Diagrams, Quizzes, Progress, Glossary, Search
  stores/      progress.ts (LocalStorage key: lea:progress:v1)
  utils/       highlight.ts (one-pass PHP/Blade highlighter)
scripts/validate-content.ts
```

## Adding a lesson
1. Add an object in `src/data/lessons/<group>.ts` with an `id` that matches its topic in `src/data/modules/index.ts`.
2. Fill in the 13 fields. Line numbers in `code[].notes` must match the code.
3. Run `npm run validate`.
