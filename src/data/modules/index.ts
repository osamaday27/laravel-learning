import type { Difficulty, LessonMeta, Module } from '@/types'

type Row = [id: string, title: string, titleAr: string, d?: Difficulty, min?: number, related?: string[]]

function mod(id: string, number: string, title: string, titleAr: string, description: string, icon: string,
  rows: Row[], def: Difficulty, project?: Module['project']) {
  const lessons: LessonMeta[] = rows.map(([lid, t, ta, d, m, r]) => ({
    id: lid, module: id, title: t, titleAr: ta, difficulty: d ?? def, minutes: m ?? 15, related: r ?? []
  }))
  return { module: { id, number, title, titleAr, description, icon, lessons: lessons.map(l => l.id), project } as Module, lessons }
}

const defs = [
  mod('php', '01', 'PHP Foundations for Laravel', 'أساسيات PHP للارافيل',
    'اللغة التي يقف عليها Laravel: الأنواع، الدوال، OOP، Composer، PSR و SOLID.', 'FileCode2', [
      ['php-syntax-types', 'PHP Syntax, Variables & Data Types', 'الصياغة والمتغيرات وأنواع البيانات', 'beginner', 12],
      ['php-arrays-functions', 'Arrays & Functions', 'المصفوفات والدوال', 'beginner', 15],
      ['php-control-flow', 'Conditions & Loops', 'الشروط والحلقات', 'beginner', 10],
      ['php-superglobals-sessions', 'Superglobals, Sessions & Cookies', 'المتغيرات العامة والجلسات والكوكيز', 'beginner', 12],
      ['php-forms-validation', 'Forms & Validation', 'النماذج والتحقق', 'beginner', 12],
      ['php-oop-classes', 'Classes, Objects & Constructors', 'الكلاسات والكائنات والمُنشئ', 'beginner', 18, ['php-interfaces-abstract']],
      ['php-inheritance', 'Inheritance', 'الوراثة', 'beginner', 12],
      ['php-interfaces-abstract', 'Interfaces & Abstract Classes', 'الواجهات والكلاسات المجردة', 'intermediate', 18, ['php-traits', 'service-container']],
      ['php-traits', 'Traits', 'السمات (Traits)', 'intermediate', 12, ['php-interfaces-abstract']],
      ['php-namespaces-composer', 'Namespaces, Autoloading, Composer & PSR', 'النطاقات والتحميل التلقائي و Composer و PSR', 'beginner', 18, ['what-is-laravel']],
      ['php-exceptions', 'Exceptions', 'الاستثناءات', 'intermediate', 12],
      ['php-solid', 'SOLID Principles', 'مبادئ SOLID', 'intermediate', 20, ['service-container', 'services-actions']],
    ], 'beginner', { title: 'تطبيق CRUD صغير بـ PHP خالص قبل البدء في Laravel' }),
  mod('fundamentals', '02', 'Laravel Fundamentals', 'أساسيات Laravel',
    'المعمارية، دورة حياة الطلب، Routes و Controllers و Middleware و Blade و Service Container.', 'Layers', [
      ['what-is-laravel', 'What is Laravel? Architecture & Request Lifecycle', 'ما هو Laravel؟ المعمارية ودورة حياة الطلب', 'beginner', 18, ['routes', 'service-container']],
      ['install-structure-artisan', 'Installing, Project Structure & Artisan', 'التثبيت وهيكل المشروع و Artisan', 'beginner', 15],
      ['routes', 'Routes', 'المسارات (Routes)', 'beginner', 18, ['controllers', 'middleware']],
      ['controllers', 'Controllers, Request & Response', 'المتحكمات والطلب والاستجابة', 'beginner', 20, ['routes', 'form-requests']],
      ['middleware', 'Middleware', 'الوسائط (Middleware)', 'intermediate', 18, ['routes', 'policies-gates']],
      ['blade-components', 'Blade Templates, Layouts & Components', 'قوالب Blade والتخطيطات والمكونات', 'beginner', 20, ['lw-what-is']],
      ['config-env', 'Environment & Configuration Files', 'البيئة وملفات الإعداد', 'beginner', 10],
      ['service-container', 'Service Container & Dependency Injection', 'حاوية الخدمات وحقن الاعتماديات', 'intermediate', 22, ['service-providers', 'php-interfaces-abstract']],
      ['service-providers', 'Service Providers', 'مزودو الخدمات', 'intermediate', 14, ['service-container']],
      ['facades', 'Facades & Helpers', 'الواجهات الساكنة (Facades) والدوال المساعدة', 'intermediate', 14, ['service-container']],
      ['localization', 'Localization', 'تعدد اللغات', 'beginner', 12],
    ], 'beginner'),
  mod('eloquent', '03', 'Database & Eloquent ORM', 'قواعد البيانات و Eloquent',
    'Migrations، Models، العلاقات، N+1، Casts، Scopes، Transactions، Factories والاختبار.', 'Database', [
      ['migrations', 'Database Connections, Migrations & Schema Builder', 'الاتصال والهجرات وبناء المخطط', 'beginner', 18, ['eloquent-models']],
      ['eloquent-models', 'Models, Eloquent & Mass Assignment', 'النماذج و Eloquent والإسناد الجماعي', 'beginner', 20, ['relationships']],
      ['query-builder', 'Query Builder', 'منشئ الاستعلامات', 'beginner', 14],
      ['relationships', 'Relationships: One-to-One, One-to-Many, Many-to-Many', 'العلاقات: واحد لواحد، واحد لمتعدد، متعدد لمتعدد', 'intermediate', 25, ['eager-loading', 'polymorphic']],
      ['through-relations', 'Has One Through & Has Many Through', 'العلاقات عبر وسيط', 'intermediate', 12],
      ['polymorphic', 'Polymorphic Relationships', 'العلاقات متعددة الأشكال', 'intermediate', 18, ['relationships']],
      ['eager-loading', 'Eager Loading, Lazy Loading & the N+1 Problem', 'التحميل المسبق والكسول ومشكلة N+1', 'intermediate', 18, ['relationships']],
      ['casts-accessors', 'Accessors, Mutators & Casts', 'المُعدِّلات والتحويلات (Casts)', 'intermediate', 16],
      ['scopes', 'Query Scopes', 'نطاقات الاستعلام (Scopes)', 'intermediate', 12],
      ['transactions', 'Database Transactions', 'المعاملات', 'intermediate', 16, ['jobs-workers']],
      ['indexing-softdeletes', 'Indexing & Soft Deletes', 'الفهرسة والحذف الناعم', 'intermediate', 12],
      ['events-observers-model', 'Model Events & Observers', 'أحداث النموذج والمراقبون', 'intermediate', 14],
      ['factories-seeders', 'Factories, Seeders & Database Testing', 'المصانع والبذور واختبار قاعدة البيانات', 'intermediate', 16, ['pest-feature']],
    ], 'intermediate', { title: 'نظام مدونة كامل: مستخدمون، مقالات، تصنيفات، تعليقات، وسوم وصلاحيات', link: '/projects/blog' }),
  mod('auth', '04', 'Authentication & Authorization', 'المصادقة والتفويض',
    'Starter Kits و Fortify و Sanctum و Passport، Policies و Gates، الأدوار والصلاحيات.', 'ShieldCheck', [
      ['auth-overview', 'Authentication vs Authorization & Choosing an Auth Solution', 'المصادقة مقابل التفويض واختيار الحل المناسب', 'beginner', 20, ['sanctum', 'policies-gates']],
      ['starter-kits-fortify', 'Starter Kits, Breeze, Jetstream & Fortify', 'حزم البداية و Fortify', 'beginner', 14],
      ['sanctum', 'Laravel Sanctum (SPA & API Tokens)', 'Laravel Sanctum', 'intermediate', 22, ['api-resources']],
      ['passport-jwt', 'Passport & JWT Concepts', 'Passport ومفاهيم JWT', 'advanced', 14],
      ['policies-gates', 'Policies & Gates', 'السياسات والبوابات', 'intermediate', 22, ['rbac']],
      ['rbac', 'Roles, Permissions & RBAC', 'الأدوار والصلاحيات', 'intermediate', 16],
      ['password-verification-mfa', 'Password Reset, Email Verification & MFA', 'استعادة كلمة المرور والتحقق و MFA', 'intermediate', 14],
    ], 'intermediate', { title: 'لوحة تحكم بأدوار Admin و Manager و Employee', link: '/packages/spatie-permission' }),
  mod('validation-files', '05', 'Validation & File Management', 'التحقق وإدارة الملفات',
    'Form Requests، القواعد المخصصة، رفع الملفات، أقراص التخزين و S3 والتنزيل الآمن.', 'FileCheck', [
      ['form-requests', 'Request Validation, Form Requests & Custom Rules', 'التحقق و Form Requests والقواعد المخصصة', 'beginner', 22, ['controllers']],
      ['file-uploads', 'File Uploads, Storage Disks & Secure Downloads', 'رفع الملفات وأقراص التخزين والتنزيل الآمن', 'intermediate', 22, ['lw-file-uploads']],
      ['image-processing', 'Image Processing', 'معالجة الصور', 'intermediate', 12],
    ], 'intermediate', { title: 'نظام إدارة منتجات مع رفع الصور والمرفقات' }),
  mod('livewire', '06', 'Livewire 3', 'Livewire 3',
    'الوحدة الأهم: من الصفر حتى الاحتراف، مع توضيح كل فرق في Livewire 4.', 'Zap', [
      ['lw-what-is', 'What is Livewire & How It Works', 'ما هو Livewire وكيف يعمل', 'beginner', 22, ['lw-components']],
      ['lw-components', 'Components, Lifecycle & Properties', 'المكونات ودورة الحياة والخصائص', 'beginner', 24, ['lw-wire-model']],
      ['lw-wire-model', 'wire:model & Data Binding', 'wire:model وربط البيانات', 'beginner', 18, ['lw-actions']],
      ['lw-actions', 'Actions, wire:click, wire:submit & Loading States', 'الأفعال و wire:click و wire:submit وحالات التحميل', 'beginner', 22, ['lw-validation-forms']],
      ['lw-validation-forms', 'Validation & Form Objects', 'التحقق وكائنات النماذج', 'intermediate', 22, ['form-requests']],
      ['lw-computed', 'Computed Properties', 'الخصائص المحسوبة', 'intermediate', 14, ['lw-search-pagination']],
      ['lw-events', 'Events, Dispatching & Listeners', 'الأحداث والإرسال والاستماع', 'intermediate', 18, ['lw-nested']],
      ['lw-search-pagination', 'Pagination, Search, Filters, Sorting & URL Parameters', 'الترقيم والبحث والفلترة والترتيب ومعاملات الرابط', 'intermediate', 26, ['lw-computed']],
      ['lw-file-uploads', 'File Uploads & Temporary Uploads', 'رفع الملفات والرفع المؤقت', 'intermediate', 18, ['file-uploads']],
      ['lw-modals-dynamic', 'Modals & Dynamic Forms', 'النوافذ المنبثقة والنماذج الديناميكية', 'intermediate', 18],
      ['lw-nested', 'Nested Components & Reactive Props', 'المكونات المتداخلة والخصائص التفاعلية', 'advanced', 18, ['lw-events']],
      ['lw-navigate-poll', 'wire:navigate, wire:poll, wire:transition & wire:dirty', 'التنقل والاستطلاع والانتقالات', 'intermediate', 16],
      ['lw-lazy-performance', 'Lazy Loading & Performance Optimization', 'التحميل الكسول وتحسين الأداء', 'advanced', 18],
      ['lw-alpine', 'Alpine.js Integration ($wire & entangle)', 'التكامل مع Alpine.js', 'intermediate', 16, ['alpine-fundamentals']],
      ['lw-security', 'Livewire Security', 'أمان Livewire', 'advanced', 20, ['policies-gates']],
      ['lw-testing', 'Testing Livewire Components', 'اختبار مكونات Livewire', 'intermediate', 16, ['pest-feature']],
    ], 'intermediate', { title: 'CRUD ← بحث وفلاتر ← جدول بيانات متقدم ← إدارة منتجات ← لوحة تحكم كاملة', link: '/projects/crm' }),
  mod('alpine', '07', 'Alpine.js', 'Alpine.js',
    'تفاعلية خفيفة داخل HTML: x-data و x-model و x-for والمتاجر والأحداث.', 'Mountain', [
      ['alpine-fundamentals', 'Alpine.js Fundamentals & Directives', 'أساسيات Alpine.js والتوجيهات', 'beginner', 22, ['lw-alpine']],
      ['alpine-stores-events', 'Alpine Stores & Events', 'المتاجر والأحداث في Alpine', 'intermediate', 14],
    ], 'beginner', { title: 'قوائم منسدلة، نوافذ، تبويبات، نماذج ديناميكية وسلة مشتريات' }),
  mod('api', '08', 'Laravel API Development', 'تطوير الـ API',
    'REST، Resources، Sanctum، الترقيم والفلترة، الإصدارات، تحديد المعدل، الأخطاء والتوثيق.', 'Webhook', [
      ['api-resources', 'REST API, API Routes & Resources', 'REST ومسارات API و API Resources', 'intermediate', 22, ['sanctum']],
      ['api-filtering', 'Pagination, Filtering & Sorting', 'الترقيم والفلترة والترتيب', 'intermediate', 14],
      ['api-errors-limits', 'Versioning, Rate Limiting & Error Handling', 'الإصدارات وتحديد المعدل ومعالجة الأخطاء', 'intermediate', 20],
      ['api-docs', 'API Documentation: OpenAPI, Swagger & Postman', 'توثيق الـ API', 'intermediate', 12],
      ['api-testing', 'API Testing', 'اختبار الـ API', 'intermediate', 14],
    ], 'intermediate', { title: 'REST API كامل للأطباء والعيادات' }),
  mod('architecture', '09', 'Laravel Service Architecture', 'معمارية الخدمات في Laravel',
    'من Fat Controllers إلى Services و Actions و DTOs و Events — ومتى لا تستخدمها.', 'Boxes', [
      ['services-actions', 'Fat vs Thin Controllers, Services & Actions', 'Controllers السمينة والنحيفة والخدمات والأفعال', 'intermediate', 24, ['repository-dto']],
      ['repository-dto', 'Repository Pattern, DTOs & Contracts', 'نمط المستودع و DTO والعقود', 'advanced', 20, ['services-actions']],
      ['events-listeners', 'Events, Listeners & Notifications', 'الأحداث والمستمعون والإشعارات', 'intermediate', 20, ['jobs-workers']],
      ['mail-schedule', 'Mailables & Scheduled Tasks', 'رسائل البريد والمهام المجدولة', 'intermediate', 14],
      ['exception-handling', 'Exception Handling', 'معالجة الاستثناءات', 'intermediate', 14],
    ], 'advanced', { title: 'إعادة هيكلة تطبيق Laravel عادي إلى معمارية نظيفة' }),
  mod('queues', '10', 'Queues & Background Processing', 'الطوابير والمعالجة الخلفية',
    'Jobs و Workers و Retry و Backoff و Batching و Chaining و Unique Jobs و Horizon.', 'ListOrdered', [
      ['jobs-workers', 'Sync vs Async, Drivers, Jobs, Workers, Retry & Failed Jobs', 'المعالجة المتزامنة وغير المتزامنة والـ Jobs والعمّال', 'intermediate', 26, ['batching-chaining']],
      ['batching-chaining', 'Batching, Chaining, Unique Jobs & Rate Limiting', 'التجميع والتسلسل والمهام الفريدة', 'advanced', 20, ['jobs-workers']],
      ['horizon-monitoring', 'Horizon & Queue Monitoring', 'Horizon ومراقبة الطوابير', 'advanced', 12],
      ['queue-idempotency', 'Idempotency & Scheduled Jobs', 'عدم التأثر بالتكرار والمهام المجدولة', 'advanced', 14],
    ], 'advanced', { title: 'نظام معالجة طلبات مع بريد ومخزون في الخلفية', link: '/projects/ecommerce' }),
  mod('testing', '11', 'Testing & Quality', 'الاختبار والجودة',
    'Pest و PHPUnit، اختبارات الميزات والوحدات، Fakes، Livewire، PHPStan و Larastan و Pint.', 'FlaskConical', [
      ['pest-feature', 'Pest, Unit & Feature Testing', 'Pest واختبارات الوحدات والميزات', 'intermediate', 24, ['fakes-mocking']],
      ['fakes-mocking', 'Mocking & Faking (Events, Jobs, Mail, Storage)', 'المحاكاة والتزييف', 'intermediate', 18, ['pest-feature']],
      ['static-analysis', 'Static Analysis: PHPStan, Larastan & Pint', 'التحليل الساكن و Pint', 'intermediate', 14],
      ['coverage', 'Test Coverage', 'تغطية الاختبارات', 'intermediate', 10],
    ], 'intermediate', { title: 'اختبارات كاملة لعملية الدفع في متجر إلكتروني', link: '/projects/ecommerce' }),
]

export const modules: Module[] = defs.map(d => d.module)
export const lessonMetas: LessonMeta[] = defs.flatMap(d => d.lessons)
export const lessonMetaById = Object.fromEntries(lessonMetas.map(l => [l.id, l])) as Record<string, LessonMeta>
export const moduleById = Object.fromEntries(modules.map(m => [m.id, m])) as Record<string, Module>
export const difficultyLabel: Record<string, string> = { beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم' }
