import type { CodeFile } from '@/types'

export interface PackageCategory { id: string; title: string; titleAr: string; application: string }

export interface PackageInfo {
  id: string
  name: string
  category: string
  /** short Arabic description */
  what: string
  problem: string
  whenToUse: string[]
  whenNot?: string[]
  install: string
  configuration: string
  commands: { cmd: string; desc: string }[]
  features: string[]
  code: CodeFile[]
  miniProject: { title: string; steps: string[] }
  mistakes: string[]
  security: string[]
  alternatives: string[]
  docs: string
  compat: { summary: string; rows: { pkg: string; laravel: string; php: string; note?: string }[]; checked: string }
  official?: boolean
}

export const categories: PackageCategory[] = [
  { id: 'auth', title: 'Authentication & Permissions', titleAr: 'المصادقة والصلاحيات', application: 'لوحة تحكم متعددة الأدوار بصلاحيات دقيقة' },
  { id: 'admin', title: 'Admin Panels', titleAr: 'لوحات الإدارة', application: 'لوحة إدارة كاملة: CRUD وفلاتر وويدجتات' },
  { id: 'tables', title: 'DataTables & UI', titleAr: 'الجداول والواجهات', application: 'جدول بيانات من جهة الخادم ببحث وترتيب وفلاتر وترقيم' },
  { id: 'media', title: 'Media & Files', titleAr: 'الوسائط والملفات', application: 'مكتبة وسائط للمنتجات بصور متعددة وتحقق وتخزين' },
  { id: 'audit', title: 'Activity & Auditing', titleAr: 'سجل النشاط والتدقيق', application: 'تتبع إجراءات المستخدمين وسجل تاريخي للتغييرات' },
  { id: 'api', title: 'API Development', titleAr: 'تطوير الـ API', application: 'API موثق بالفلترة والترقيم' },
  { id: 'monitoring', title: 'Performance & Monitoring', titleAr: 'الأداء والمراقبة', application: 'مراقبة الاستعلامات والطوابير والكاش' },
  { id: 'quality', title: 'Development & Code Quality', titleAr: 'التطوير وجودة الكود', application: 'خط فحص جودة لمشروع Laravel' },
  { id: 'payments', title: 'Payments & E-Commerce', titleAr: 'المدفوعات', application: 'تكامل دفع آمن مع Webhooks و Idempotency وسجل المعاملات' },
  { id: 'tenancy', title: 'Multi-Tenancy', titleAr: 'تعدد المستأجرين', application: 'معمارية SaaS متعددة المستأجرين' },
]

/** Packages listed in the curriculum whose full guide is not written yet */
export const plannedPackages: { name: string; category: string }[] = [
  { name: 'laravel/passport', category: 'auth' }, { name: 'laravel/fortify', category: 'auth' },
  { name: 'Laravel Nova', category: 'admin' }, { name: 'Backpack for Laravel', category: 'admin' },
  { name: 'PowerGrid', category: 'tables' }, { name: 'Livewire Tables (Rappasoft)', category: 'tables' },
  { name: 'spatie/laravel-backup', category: 'media' }, { name: 'Intervention Image', category: 'media' },
  { name: 'owen-it/laravel-auditing', category: 'audit' }, { name: 'spatie/laravel-data', category: 'api' }, { name: 'L5-Swagger', category: 'api' },
  { name: 'spatie/laravel-responsecache', category: 'monitoring' },
  { name: 'barryvdh/laravel-debugbar', category: 'quality' }, { name: 'Omnipay / Mollie / Stripe SDK', category: 'payments' },
  { name: 'Spatie Multitenancy', category: 'tenancy' },
]

const CHECKED = 'ديسمبر 2026'

export const packages: PackageInfo[] = [
  {
    id: 'spatie-permission', name: 'spatie/laravel-permission', category: 'auth',
    what: 'إدارة الأدوار (Roles) والصلاحيات (Permissions) في قاعدة البيانات، وربطها بالمستخدمين، مع تكامل كامل مع Gate و @can في Laravel.',
    problem: 'أعمدة مثل is_admin و is_manager لا تتوسع؛ كل صلاحية جديدة تحتاج عمودًا وكودًا. الحزمة تجعل الصلاحيات بيانات قابلة للإدارة من لوحة التحكم.',
    whenToUse: ['نظام بأدوار متعددة (Admin, Manager, Employee) وصلاحيات قابلة للتعديل.', 'الحاجة لإعطاء صلاحية مباشرة لمستخدم بعينه.', 'فرق (Teams) بأدوار مختلفة لكل فريق.'],
    whenNot: ['تطبيق بدورين ثابتين لا يتغيران — عمود role + Policies أبسط.', 'قواعد تعتمد على بيانات السجل (مالك الفاتورة) — هذه مهمة Policies، والحزمة تكملها لا تستبدلها.'],
    install: `composer require spatie/laravel-permission
php artisan vendor:publish --provider="Spatie\\Permission\\PermissionServiceProvider"
php artisan optimize:clear
php artisan migrate`,
    configuration: 'config/permission.php: أسماء الجداول، مدة التخزين المؤقت، تفعيل Teams (يجب قبل تشغيل Migrations). أضف trait HasRoles إلى User.',
    commands: [
      { cmd: 'php artisan permission:create-role manager', desc: 'إنشاء دور' },
      { cmd: 'php artisan permission:create-permission "invoices.delete"', desc: 'إنشاء صلاحية' },
      { cmd: 'php artisan permission:show', desc: 'عرض الأدوار والصلاحيات' },
      { cmd: 'php artisan permission:cache-reset', desc: 'مسح كاش الصلاحيات (بعد التعديل اليدوي في قاعدة البيانات)' },
    ],
    features: ['أدوار وصلاحيات متعددة لكل مستخدم', 'صلاحيات مباشرة بدون دور', 'تكامل مع $user->can() و @can و Policies', 'Middleware: role و permission و role_or_permission', 'Teams و Wildcard permissions', 'تخزين مؤقت للصلاحيات'],
    code: [{
      path: 'database/seeders/RolesSeeder.php', lang: 'php', responsibility: 'إنشاء الأدوار والصلاحيات',
      code: `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;
use Spatie\\Permission\\Models\\Permission;
use Spatie\\Permission\\Models\\Role;
use Spatie\\Permission\\PermissionRegistrar;

class RolesSeeder extends Seeder
{
    public function run(): void
    {
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        $permissions = ['customers.view', 'customers.edit', 'invoices.view', 'invoices.issue', 'invoices.delete', 'users.manage'];
        foreach ($permissions as $name) {
            Permission::findOrCreate($name);
        }

        Role::findOrCreate('employee')->syncPermissions(['customers.view', 'invoices.view']);
        Role::findOrCreate('manager')->syncPermissions(['customers.view', 'customers.edit', 'invoices.view', 'invoices.issue']);
        Role::findOrCreate('admin')->syncPermissions(Permission::all());
    }
}`,
      notes: [{ lines: '14', text: 'مسح الكاش قبل التعديل.' }, { lines: '16-19', text: 'أسماء صلاحيات بنمط resource.action.' }, { lines: '21-23', text: 'syncPermissions يجعل الدور بالصلاحيات المحددة بالضبط.' }]
    }, {
      path: 'bootstrap/app.php + routes/web.php', lang: 'php', responsibility: 'Middleware والاستخدام',
      code: `// bootstrap/app.php
->withMiddleware(function (Middleware $middleware) {
    $middleware->alias([
        'role' => \\Spatie\\Permission\\Middleware\\RoleMiddleware::class,
        'permission' => \\Spatie\\Permission\\Middleware\\PermissionMiddleware::class,
        'role_or_permission' => \\Spatie\\Permission\\Middleware\\RoleOrPermissionMiddleware::class,
    ]);
})

// routes/web.php
Route::middleware(['auth', 'permission:users.manage'])->group(function () {
    Route::resource('users', UserController::class);
});

// anywhere
$user->assignRole('manager');
$user->can('invoices.issue');        // true
$user->hasRole('admin');             // false`,
      notes: [{ lines: '3-7', text: 'تسجيل aliases (Laravel 11/12).' }, { lines: '11', text: 'فحص على مستوى المسار.' }, { lines: '17', text: 'can() يعمل لأن الحزمة تسجل الصلاحيات في Gate.' }]
    }],
    miniProject: { title: 'لوحة تحكم بأدوار Admin و Manager و Employee', steps: ['تثبيت الحزمة وإضافة HasRoles لـ User.', 'Seeder للأدوار والصلاحيات أعلاه.', 'Gate::before في AppServiceProvider يمنح admin كل شيء (اختياري).', 'حماية المسارات بـ permission: و @can في القوائم.', 'شاشة Livewire لتعيين الأدوار للمستخدمين (users.manage).', 'اختبارات: employee يحصل على 403 عند إصدار فاتورة.'] },
    mistakes: ['تعديل الجداول يدويًا دون permission:cache-reset.', 'فحص الأدوار (hasRole) في كل مكان بدل الصلاحيات — الصلاحيات أدق وأسهل تعديلًا.', 'تفعيل Teams بعد تشغيل Migrations.'],
    security: ['الصلاحيات لا تغني عن Policies للتحقق من ملكية السجل.', 'احمِ شاشة إدارة الأدوار نفسها بصلاحية خاصة وسجّل التغييرات (activitylog).'],
    alternatives: ['Policies + عمود role (للحالات البسيطة)', 'Bouncer (silber/bouncer)', 'Filament Shield (لواجهة إدارة الصلاحيات فوق spatie في Filament)'],
    docs: 'https://spatie.be/docs/laravel-permission',
    compat: { summary: 'الإصدارات تختلف في متطلبات PHP؛ اختر حسب بيئتك.', rows: [
      { pkg: '^6.0', laravel: '8 – 12', php: '8.0+' }, { pkg: '^7.0', laravel: '12 – 13', php: '8.3+', note: 'أسماء الأحداث والأوامر أُضيف لها لاحقة Event/Command' }, { pkg: '^8.0', laravel: '12+', php: '8.3+', note: 'الأحدث — راجع دليل الترقية' }
    ], checked: CHECKED }
  },
  {
    id: 'sanctum', name: 'laravel/sanctum', category: 'auth', official: true,
    what: 'حزمة Laravel الرسمية لمصادقة SPA بالكوكيز ورموز API الشخصية بقدرات (Abilities).',
    problem: 'بناء نظام رموز آمن يدويًا (تخزين مشفر، انتهاء، إلغاء، قدرات) معقد ومعرض للأخطاء.',
    whenToUse: ['تطبيق موبايل خاص بك.', 'SPA على نفس النطاق الرئيسي.', 'رموز API لعملاء داخليين مع صلاحيات محدودة.'],
    whenNot: ['تحتاج خادم OAuth2 كامل لتطبيقات طرف ثالث ← Passport.'],
    install: 'php artisan install:api',
    configuration: 'config/sanctum.php: stateful domains للـ SPA، و expiration للرموز. أضف HasApiTokens إلى User.',
    commands: [{ cmd: 'php artisan install:api', desc: 'تثبيت Sanctum وإنشاء routes/api.php والجدول' }, { cmd: 'php artisan sanctum:prune-expired --hours=24', desc: 'حذف الرموز المنتهية (جدوله يوميًا)' }],
    features: ['Personal Access Tokens مخزنة كتجزئة', 'Abilities لكل رمز', 'مصادقة SPA بالجلسة والكوكيز', 'انتهاء صلاحية الرموز'],
    code: [{ path: 'routes/api.php', lang: 'php', responsibility: 'انظر درس Sanctum للمثال الكامل', code: `Route::middleware('auth:sanctum')->get('/me', fn (Request $request) => $request->user());` }],
    miniProject: { title: 'API موبايل بتسجيل دخول وأجهزة متعددة', steps: ['install:api', 'TokenController لإصدار الرموز بقدرات حسب الدور', 'شاشة "أجهزتي" لإلغاء رموز محددة', 'جدولة sanctum:prune-expired'] },
    mistakes: ['رموز بلا انتهاء.', 'نسيان تسجيل aliases لـ abilities.'],
    security: ['HTTPS إلزامي.', 'احذف الرموز عند تغيير كلمة المرور.'],
    alternatives: ['laravel/passport', 'حزم JWT من أطراف ثالثة'],
    docs: 'https://laravel.com/docs/12.x/sanctum',
    compat: { summary: 'حزمة رسمية تتبع إصدارات Laravel.', rows: [{ pkg: '^4.0', laravel: '11 – 12', php: '8.2+' }], checked: CHECKED }
  },
  {
    id: 'filament', name: 'filament/filament', category: 'admin',
    what: 'إطار لبناء لوحات الإدارة والتطبيقات الداخلية بسرعة فوق Livewire و Tailwind: موارد CRUD، جداول، نماذج، ويدجتات، وصفحات مخصصة.',
    problem: 'بناء لوحة إدارة يدويًا (جداول بفلاتر، نماذج، صلاحيات، إشعارات) يستغرق أسابيع.',
    whenToUse: ['لوحات إدارة وأنظمة داخلية (ERP, CRM).', 'فريق PHP يريد واجهة احترافية بسرعة.'],
    whenNot: ['واجهة عامة للعملاء بتصميم فريد جدًا.', 'مشروع مقيد بـ Livewire 3 ويريد Filament 5 (يتطلب Livewire 4).'],
    install: `composer require filament/filament:"^4.0"   # Livewire 3
# or: composer require filament/filament:"^5.0"   # Livewire 4
php artisan filament:install --panels
php artisan make:filament-user`,
    configuration: 'app/Providers/Filament/AdminPanelProvider.php: المسار، الألوان، الموارد، المصادقة. ونفّذ canAccessPanel() في User للإنتاج.',
    commands: [{ cmd: 'php artisan make:filament-resource Customer --generate', desc: 'مورد CRUD من أعمدة الجدول' }, { cmd: 'php artisan make:filament-widget StatsOverview --stats-overview', desc: 'ويدجت إحصاءات' }, { cmd: 'php artisan make:filament-page Settings', desc: 'صفحة مخصصة' }],
    features: ['Resources: قائمة/إنشاء/تعديل/عرض', 'Tables: بحث، ترتيب، فلاتر، إجراءات جماعية', 'Forms و Infolists', 'Widgets: إحصاءات ورسوم', 'Multi-tenancy مدمج', 'إشعارات وإجراءات (Actions)'],
    code: [{
      path: 'app/Filament/Resources/Customers/Tables/CustomersTable.php', lang: 'php', responsibility: 'جدول Filament v4/v5',
      code: `<?php

namespace App\\Filament\\Resources\\Customers\\Tables;

use Filament\\Actions\\BulkActionGroup;
use Filament\\Actions\\DeleteBulkAction;
use Filament\\Actions\\EditAction;
use Filament\\Tables\\Columns\\TextColumn;
use Filament\\Tables\\Filters\\SelectFilter;
use Filament\\Tables\\Table;

class CustomersTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')->searchable()->sortable(),
                TextColumn::make('email')->searchable(),
                TextColumn::make('orders_count')->counts('orders')->label('الطلبات'),
                TextColumn::make('created_at')->date()->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')->options(['active' => 'نشط', 'blocked' => 'محظور']),
            ])
            ->recordActions([EditAction::make()])
            ->toolbarActions([
                BulkActionGroup::make([DeleteBulkAction::make()]),
            ]);
    }
}`,
      notes: [{ lines: '5-7', text: 'في v4 توحدت الإجراءات تحت Filament\\Actions.' }, { lines: '20', text: 'counts() يستخدم withCount فيتجنب N+1.' }, { lines: '26-29', text: 'recordActions للصفوف و toolbarActions للإجراءات الجماعية (أسماء v4).' }]
    }, {
      path: 'app/Models/User.php', lang: 'php', responsibility: 'تقييد دخول اللوحة في الإنتاج',
      code: `use Filament\\Models\\Contracts\\FilamentUser;
use Filament\\Panel;

class User extends Authenticatable implements FilamentUser
{
    public function canAccessPanel(Panel $panel): bool
    {
        return $this->hasRole(['admin', 'manager']);
    }
}`,
      notes: [{ lines: '6-9', text: 'بدونها في الإنتاج يُرفض الدخول افتراضيًا؛ لا تجعلها true للجميع.' }]
    }],
    miniProject: { title: 'لوحة إدارة كاملة', steps: ['تثبيت Filament ولوحة admin', 'موارد: العملاء، المنتجات، الطلبات (--generate ثم تخصيص)', 'فلاتر وإجراءات جماعية', 'ويدجت إحصاءات (مبيعات اليوم، الطلبات المعلقة)', 'Policies لكل Model (Filament يحترمها تلقائيًا)', 'canAccessPanel بالأدوار'] },
    mistakes: ['canAccessPanel تعيد true دائمًا.', 'خلط إصدارات: Filament 4 مع Livewire 4 أو 5 مع Livewire 3.', 'نسخ أمثلة v3 (->actions()) في مشروع v4.'],
    security: ['Filament يحترم Policies؛ اكتبها لكل Model.', 'لا تعرض حقولًا حساسة في الجداول دون صلاحية.'],
    alternatives: ['Laravel Nova (رسمي مدفوع، Vue)', 'Backpack for Laravel (نواة مفتوحة + إضافات مدفوعة — راجع الترخيص الحالي)', 'لوحة مخصصة بـ Livewire'],
    docs: 'https://filamentphp.com/docs',
    compat: { summary: 'v5 مطابق لـ v4 وظيفيًا؛ الفرق الوحيد دعم Livewire 4.', rows: [
      { pkg: '^4.0', laravel: '11.28+ / 12', php: '8.2+', note: 'Livewire 3' }, { pkg: '^5.0', laravel: '11.28+ / 12 / 13', php: '8.2+', note: 'Livewire 4 + Tailwind 4' }
    ], checked: CHECKED }
  },
  {
    id: 'medialibrary', name: 'spatie/laravel-medialibrary', category: 'media',
    what: 'ربط الملفات بأي Model في مجموعات (Collections) مع تحويلات صور تلقائية (Conversions) وصور متجاوبة، على أي قرص تخزين.',
    problem: 'أعمدة image1, image2... أو جداول صور يدوية مع منطق تصغير وحذف وروابط متكرر.',
    whenToUse: ['منتجات بصور متعددة ومصغرات.', 'مرفقات متنوعة لعدة Models.'],
    whenNot: ['صورة شخصية واحدة بسيطة — عمود path يكفي.'],
    install: `composer require "spatie/laravel-medialibrary:^11.0"
php artisan vendor:publish --provider="Spatie\\MediaLibrary\\MediaLibraryServiceProvider" --tag="medialibrary-migrations"
php artisan migrate`,
    configuration: 'config/media-library.php (اختياري): القرص الافتراضي، الحد الأقصى للحجم، الطابور للتحويلات. التحويلات تحتاج امتداد GD أو Imagick.',
    commands: [{ cmd: 'php artisan media-library:regenerate', desc: 'إعادة توليد التحويلات' }, { cmd: 'php artisan media-library:clean', desc: 'تنظيف الملفات اليتيمة والتحويلات القديمة' }],
    features: ['Collections مع قيود (ملف واحد، أنواع MIME)', 'Conversions (thumb, webp) في الطابور', 'Responsive images', 'أي قرص Laravel (local, s3)'],
    code: [{
      path: 'app/Models/Product.php', lang: 'php', responsibility: 'تجهيز الموديل',
      code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Spatie\\Image\\Enums\\Fit;
use Spatie\\MediaLibrary\\HasMedia;
use Spatie\\MediaLibrary\\InteractsWithMedia;
use Spatie\\MediaLibrary\\MediaCollections\\Models\\Media;

class Product extends Model implements HasMedia
{
    use InteractsWithMedia;

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('gallery')
            ->acceptsMimeTypes(['image/jpeg', 'image/png', 'image/webp']);
        $this->addMediaCollection('manual')->singleFile();
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('thumb')
            ->fit(Fit::Crop, 300, 300)
            ->format('webp')
            ->queued();
    }
}

// Controller:
// $product->addMediaFromRequest('image')->toMediaCollection('gallery');
// $product->getFirstMediaUrl('gallery', 'thumb');`,
      notes: [{ lines: '11', text: 'الواجهة + الـ Trait إلزاميان.' }, { lines: '17-19', text: 'مجموعة بأنواع مسموحة، وأخرى بملف واحد.' }, { lines: '24-27', text: 'مصغر 300×300 بصيغة webp في الطابور (Fit من spatie/image v3).' }]
    }],
    miniProject: { title: 'مكتبة وسائط للمنتجات', steps: ['gallery بصور متعددة + manual بملف PDF واحد', 'تحقق في FormRequest قبل الإضافة', 'مصغرات في الطابور', 'عرض المعرض بالمصغرات وإعادة الترتيب (order_column)', 'تخزين على S3 في الإنتاج'] },
    mistakes: ['تشغيل التحويلات متزامنة لصور كبيرة.', 'نسيان امتداد GD/Imagick على الخادم.'],
    security: ['تحقق من النوع والحجم في الطلب أيضًا.', 'للملفات الخاصة استخدم قرصًا خاصًا و getTemporaryUrl.'],
    alternatives: ['Laravel Filesystem مع جدول مخصص', 'Intervention Image للمعالجة فقط'],
    docs: 'https://spatie.be/docs/laravel-medialibrary/v11',
    compat: { summary: 'v11 هو الإصدار الحالي. تحقق من صفحة المتطلبات قبل التثبيت.', rows: [{ pkg: '^11.0', laravel: 'راجع صفحة Requirements', php: 'راجع صفحة Requirements' }], checked: CHECKED }
  },
  {
    id: 'activitylog', name: 'spatie/laravel-activitylog', category: 'audit',
    what: 'تسجيل نشاط المستخدمين وتغييرات النماذج (القيم قبل وبعد) في جدول activity_log.',
    problem: '"من غيّر سعر هذا المنتج ومتى؟" سؤال بلا إجابة بدون سجل تدقيق.',
    whenToUse: ['أنظمة مالية وطبية وإدارية تتطلب تتبع التغييرات.', 'عرض "سجل النشاط" للمستخدمين.'],
    install: `composer require spatie/laravel-activitylog
php artisan vendor:publish --provider="Spatie\\Activitylog\\ActivitylogServiceProvider" --tag="activitylog-migrations"
php artisan migrate`,
    configuration: 'config/activitylog.php: مدة الاحتفاظ بالسجلات (delete_records_older_than_days).',
    commands: [{ cmd: 'php artisan activitylog:clean', desc: 'حذف السجلات الأقدم من المدة المحددة (جدوله)' }],
    features: ['تسجيل تلقائي لـ created/updated/deleted', 'القيم القديمة والجديدة', 'تسجيل يدوي بسياق (causer, subject, properties)', 'سجلات بأسماء (log names)'],
    code: [{
      path: 'app/Models/Product.php', lang: 'php', responsibility: 'تسجيل تلقائي (API الإصدار 4)',
      code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Spatie\\Activitylog\\LogOptions;
use Spatie\\Activitylog\\Traits\\LogsActivity;

class Product extends Model
{
    use LogsActivity;

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['name', 'price', 'stock', 'status'])
            ->logOnlyDirty()
            ->dontSubmitEmptyLogs()
            ->useLogName('catalog');
    }
}

// manual:
// activity('orders')->causedBy(auth()->user())->performedOn($order)
//     ->withProperties(['ip' => request()->ip()])->log('order cancelled');`,
      notes: [{ lines: '16', text: 'سجّل الحقول المهمة فقط — لا كلمات مرور أو رموز.' }, { lines: '17', text: 'الحقول المتغيرة فقط.' }]
    }],
    miniProject: { title: 'سجل تدقيق للمنتجات والطلبات', steps: ['LogsActivity على Product و Order', 'تسجيل يدوي لعمليات حساسة (إلغاء، استرداد)', 'شاشة Livewire تعرض السجل بفلاتر (المستخدم، التاريخ، النوع)', 'جدولة activitylog:clean'] },
    mistakes: ['تسجيل كل الأعمدة بما فيها الحساسة.', 'عدم تنظيف السجل فيتضخم الجدول.'],
    security: ['لا تسجل كلمات مرور أو رموز أو بيانات بطاقات.', 'اجعل السجل للقراءة فقط في الواجهة.'],
    alternatives: ['owen-it/laravel-auditing', 'Model Observers مع جدول مخصص'],
    docs: 'https://spatie.be/docs/laravel-activitylog',
    compat: { summary: 'الإصدار 5 يتطلب PHP 8.4 — المثال يستخدم API الإصدار 4؛ راجع دليل الترقية إن استخدمت v5.', rows: [{ pkg: '^4.0', laravel: '8 – 12', php: '8.1+' }, { pkg: '^5.0', laravel: '12+', php: '8.4+' }], checked: CHECKED }
  },
  {
    id: 'query-builder', name: 'spatie/laravel-query-builder', category: 'api',
    what: 'بناء استعلامات Eloquent من معاملات الرابط بأمان: ?filter[name]=..&sort=-created_at&include=clinic، مع قوائم بيضاء لما يُسمح به.',
    problem: 'كتابة منطق فلترة وترتيب وتضمين يدويًا لكل Endpoint، مع خطر السماح بأعمدة غير مقصودة.',
    whenToUse: ['APIs بفلترة وترتيب مرنين.', 'اتباع أسلوب قريب من JSON:API.'],
    install: 'composer require spatie/laravel-query-builder',
    configuration: 'config/query-builder.php (اختياري): أسماء المعاملات (filter, sort, include).',
    commands: [],
    features: ['allowedFilters (partial, exact, scope, callback)', 'allowedSorts', 'allowedIncludes للعلاقات', 'allowedFields لاختيار الأعمدة'],
    code: [{
      path: 'app/Http/Controllers/Api/V1/DoctorController.php', lang: 'php', responsibility: 'قائمة قابلة للفلترة',
      code: `use Spatie\\QueryBuilder\\AllowedFilter;
use Spatie\\QueryBuilder\\QueryBuilder;

public function index()
{
    $doctors = QueryBuilder::for(Doctor::class)
        ->allowedFilters([
            'name',
            AllowedFilter::exact('specialty'),
            AllowedFilter::exact('clinic_id'),
        ])
        ->allowedSorts(['name', 'consultation_fee'])
        ->allowedIncludes(['clinic'])
        ->paginate(20)
        ->appends(request()->query());

    return DoctorResource::collection($doctors);
}
// GET /api/v1/doctors?filter[specialty]=cardiology&sort=-consultation_fee&include=clinic`,
      notes: [{ lines: '8', text: 'فلتر جزئي (LIKE).' }, { lines: '9-10', text: 'تطابق تام.' }, { lines: '12', text: 'أي ترتيب غير مسموح يرمي استثناء 400.' }]
    }],
    miniProject: { title: 'API موثق ومفلتر', steps: ['QueryBuilder في index', 'API Resources', 'توثيق تلقائي بـ Scramble', 'اختبارات للفلاتر المرفوضة'] },
    mistakes: ['allowedIncludes لعلاقات حساسة.', 'فلترة على أعمدة غير مفهرسة.'],
    security: ['القوائم البيضاء هي جوهر الأمان هنا — لا تسمح بكل شيء.'],
    alternatives: ['فلترة يدوية بـ when()', 'Laravel JSON:API Resources (Laravel 13)'],
    docs: 'https://spatie.be/docs/laravel-query-builder',
    compat: { summary: 'v7 يتطلب Laravel 12+ و PHP 8.3+. المثال بـ API الإصدار 6 الشائع؛ راجع تغييرات v7.', rows: [{ pkg: '^6.0', laravel: '10 – 12', php: '8.2+' }, { pkg: '^7.0', laravel: '12+', php: '8.3+' }], checked: CHECKED }
  },
  {
    id: 'scramble', name: 'dedoc/scramble', category: 'api',
    what: 'توليد توثيق OpenAPI (Swagger) تلقائيًا من كود Laravel (المسارات، Form Requests، Resources) دون كتابة تعليقات PHPDoc كثيرة.',
    problem: 'توثيق مكتوب يدويًا يتقادم بسرعة ولا يطابق الكود.',
    whenToUse: ['APIs تستهلكها فرق أخرى أو تطبيقات موبايل.'],
    install: 'composer require dedoc/scramble',
    configuration: 'التوثيق متاح على /docs/api محليًا. للإنتاج عرّف Gate viewApiDocs. الإعداد في config/scramble.php.',
    commands: [{ cmd: 'php artisan scramble:export', desc: 'تصدير ملف openapi.json' }],
    features: ['استنتاج المعاملات من Validation', 'استنتاج الاستجابات من Resources', 'واجهة توثيق تفاعلية', 'تصدير OpenAPI'],
    code: [{ path: 'app/Providers/AppServiceProvider.php', lang: 'php', responsibility: 'إتاحة التوثيق في الإنتاج لمستخدمين محددين', code: `Gate::define('viewApiDocs', fn (User $user) => $user->hasRole('developer'));` }],
    miniProject: { title: 'توثيق API الأطباء', steps: ['تثبيت Scramble', 'Form Requests لكل Endpoint (تظهر في التوثيق)', 'Resources مكتوبة الأنواع', 'تصدير openapi.json لـ Postman'] },
    mistakes: ['ترك التوثيق مفتوحًا للعامة على الإنتاج دون قصد.'],
    security: ['التوثيق يكشف بنية الـ API؛ قيّده.'],
    alternatives: ['L5-Swagger (تعليقات OpenAPI يدوية)', 'Postman Collections'],
    docs: 'https://scramble.dedoc.co',
    compat: { summary: 'إصدار ما قبل 1.0 (0.x) — قد تتغير الواجهات بين الإصدارات الفرعية.', rows: [{ pkg: '^0.13', laravel: '10 – 13 (راجع README)', php: '8.1+' }], checked: CHECKED }
  },
  {
    id: 'horizon', name: 'laravel/horizon', category: 'monitoring', official: true,
    what: 'لوحة ومدير لطوابير Redis: إعداد العمال بالكود، موازنة تلقائية، ومراقبة الإنتاجية والفشل وأزمنة الانتظار.',
    problem: 'طوابير Redis بلا رؤية: كم Job في الانتظار؟ ما الذي فشل؟ هل العمال كافون؟',
    whenToUse: ['طوابير Redis في الإنتاج.'],
    whenNot: ['طوابير database أو SQS — Horizon لـ Redis فقط.'],
    install: `composer require laravel/horizon
php artisan horizon:install`,
    configuration: 'config/horizon.php: supervisors لكل بيئة (الطوابير، عدد العمال، balance). Gate viewHorizon في HorizonServiceProvider للإنتاج.',
    commands: [{ cmd: 'php artisan horizon', desc: 'تشغيل Horizon (تحت Supervisor)' }, { cmd: 'php artisan horizon:terminate', desc: 'إيقاف لطيف بعد النشر' }, { cmd: 'php artisan horizon:snapshot', desc: 'لقطات المقاييس (جدولها كل 5 دقائق)' }],
    features: ['لوحة /horizon', 'Auto-balancing للعمال', 'وسوم ومراقبة', 'إعادة محاولة الـ Jobs الفاشلة من الواجهة'],
    code: [{ path: 'config/horizon.php', lang: 'php', responsibility: 'Supervisor للإنتاج', code: `'environments' => [
    'production' => [
        'supervisor-1' => [
            'connection' => 'redis',
            'queue' => ['high', 'default', 'imports'],
            'balance' => 'auto',
            'minProcesses' => 2,
            'maxProcesses' => 12,
            'tries' => 3,
            'timeout' => 120,
        ],
    ],
],` }],
    miniProject: { title: 'مراقبة طوابير نظام الطلبات', steps: ['Horizon + Redis', 'طوابير high/default/imports', 'Supervisor لـ php artisan horizon', 'horizon:terminate في سكربت النشر', 'تنبيهات Long wait'] },
    mistakes: ['تشغيل queue:work و Horizon معًا على نفس الطوابير.', 'نسيان horizon:terminate بعد النشر.'],
    security: ['Gate viewHorizon إلزامي — اللوحة تعرض بيانات الـ Jobs.'],
    alternatives: ['queue:work + Supervisor', 'Laravel Pulse لمؤشرات عامة'],
    docs: 'https://laravel.com/docs/12.x/horizon',
    compat: { summary: 'رسمية وتتبع Laravel؛ تتطلب Redis.', rows: [{ pkg: '^5.0', laravel: '10 – 12', php: '8.0+' }], checked: CHECKED }
  },
  {
    id: 'telescope', name: 'laravel/telescope', category: 'monitoring', official: true,
    what: 'مساعد تطوير يسجل الطلبات والاستعلامات والاستثناءات والـ Jobs والبريد والكاش، مع لوحة /telescope.',
    problem: 'صعوبة معرفة ما يحدث داخل طلب: كم استعلامًا؟ ما البطيء؟ ما الاستثناء؟',
    whenToUse: ['بيئة التطوير والاختبار المحلي.'],
    whenNot: ['الإنتاج عالي الحركة بدون تصفية (يكتب كثيرًا في قاعدة البيانات).'],
    install: `composer require laravel/telescope --dev
php artisan telescope:install
php artisan migrate`,
    configuration: 'سجّله محليًا فقط (راجع قسم Local Only Installation في التوثيق). Gate viewTelescope إن فُعّل خارج local.',
    commands: [{ cmd: 'php artisan telescope:prune --hours=48', desc: 'حذف السجلات القديمة' }],
    features: ['Requests', 'Queries (مع البطيئة)', 'Exceptions', 'Jobs', 'Mail', 'Cache', 'Models events'],
    code: [{ path: 'usage', lang: 'text', responsibility: 'كشف N+1', code: `1. Open /telescope/requests
2. Click the slow request
3. Queries tab -> look for the same query repeated N times
4. Fix with with()/withCount()` }],
    miniProject: { title: 'تشخيص صفحة بطيئة', steps: ['تثبيت Telescope محليًا', 'فتح الصفحة البطيئة', 'تحديد الاستعلامات المكررة', 'إصلاح بـ Eager Loading والتحقق مجددًا'] },
    mistakes: ['تركه مفعلًا في الإنتاج بلا Gate.'],
    security: ['يعرض بيانات حساسة (طلبات، رؤوس)؛ لا تتركه مفتوحًا.'],
    alternatives: ['Laravel Debugbar', 'Laravel Pulse (للإنتاج)'],
    docs: 'https://laravel.com/docs/12.x/telescope',
    compat: { summary: 'رسمية.', rows: [{ pkg: '^5.0', laravel: '10 – 12', php: '8.0+' }], checked: CHECKED }
  },
  {
    id: 'pulse', name: 'laravel/pulse', category: 'monitoring', official: true,
    what: 'لوحة مراقبة أداء خفيفة للإنتاج: الطلبات البطيئة، الاستعلامات البطيئة، الـ Jobs، الاستثناءات، استخدام الخادم، والمستخدمون الأكثر نشاطًا.',
    problem: 'Telescope ثقيل للإنتاج؛ وأدوات APM الخارجية مكلفة.',
    whenToUse: ['مراقبة تطبيق في الإنتاج بنظرة عامة.'],
    install: `composer require laravel/pulse
php artisan vendor:publish --provider="Laravel\\Pulse\\PulseServiceProvider"
php artisan migrate`,
    configuration: 'config/pulse.php لعتبات البطء. Gate viewPulse. لتطبيقات كبيرة: تخزين في قاعدة منفصلة و ingest عبر Redis.',
    commands: [{ cmd: 'php artisan pulse:check', desc: 'جمع مقاييس الخادم (تحت Supervisor)' }, { cmd: 'php artisan pulse:work', desc: 'معالجة الإدخال عبر Redis' }],
    features: ['Slow requests/queries/jobs', 'Exceptions', 'Servers', 'Usage', 'Cache hit ratio', 'بطاقات مخصصة'],
    code: [{ path: 'app/Providers/AppServiceProvider.php', lang: 'php', responsibility: 'حماية اللوحة', code: `Gate::define('viewPulse', fn (User $user) => $user->hasRole('admin'));` }],
    miniProject: { title: 'مراقبة الأداء والكاش', steps: ['تثبيت Pulse', 'ضبط عتبة الاستعلامات البطيئة', 'pulse:check تحت Supervisor', 'مراجعة أسبوعية لأبطأ الاستعلامات وإضافة فهارس'] },
    mistakes: ['تخزين بيانات Pulse في قاعدة الإنتاج الرئيسية لتطبيق ضخم.'],
    security: ['Gate إلزامي.'],
    alternatives: ['Sentry, New Relic, Datadog', 'Telescope (للتطوير)'],
    docs: 'https://laravel.com/docs/12.x/pulse',
    compat: { summary: 'رسمية.', rows: [{ pkg: '^1.0', laravel: '10.48+ / 11 / 12', php: '8.1+' }], checked: CHECKED }
  },
  {
    id: 'pest', name: 'pestphp/pest', category: 'quality',
    what: 'إطار اختبار بصياغة معبرة فوق PHPUnit، مع إضافة Laravel، واختبار المعمارية والمتصفح (v4).',
    problem: 'اختبارات PHPUnit المطولة تقلل الحماس لكتابة الاختبارات.',
    whenToUse: ['أي مشروع Laravel جديد (خيار متاح في المثبّت).'],
    install: `composer require pestphp/pest --dev --with-all-dependencies
composer require pestphp/pest-plugin-laravel --dev
./vendor/bin/pest --init`,
    configuration: 'tests/Pest.php لربط TestCase و RefreshDatabase.',
    commands: [{ cmd: 'php artisan test --parallel', desc: 'تشغيل متوازٍ' }, { cmd: './vendor/bin/pest --coverage --min=80', desc: 'تغطية بحد أدنى (يتطلب Xdebug أو PCOV)' }],
    features: ['it/test/expect', 'Datasets', 'Architecture testing (arch())', 'Browser testing (v4)', 'Parallel'],
    code: [{ path: 'tests/Arch.php', lang: 'php', responsibility: 'اختبار معماري', code: `<?php

arch('controllers do not use DB facade directly')
    ->expect('App\\Http\\Controllers')
    ->not->toUse('Illuminate\\Support\\Facades\\DB');

arch('no debugging leftovers')
    ->expect(['dd', 'dump', 'ray'])
    ->not->toBeUsed();` }],
    miniProject: { title: 'خط جودة', steps: ['Pest + Larastan + Pint', 'اختبارات Feature للمسارات الحرجة', 'Arch tests لقواعد الطبقات', 'CI يمنع الدمج عند الفشل'] },
    mistakes: ['Pest 4 على PHP 8.2 (يتطلب 8.3+).'],
    security: ['اختبر مسارات التفويض والرفض.'],
    alternatives: ['PHPUnit مباشرة'],
    docs: 'https://pestphp.com/docs',
    compat: { summary: 'اختر الإصدار حسب PHP.', rows: [{ pkg: '^3.0', laravel: '10 – 12', php: '8.2+' }, { pkg: '^4.0', laravel: '11 – 13', php: '8.3+', note: 'PHPUnit 12' }, { pkg: '^5.0', laravel: 'راجع التوثيق', php: 'راجع التوثيق', note: 'صدر مؤخرًا' }], checked: CHECKED }
  },
  {
    id: 'larastan', name: 'larastan/larastan', category: 'quality',
    what: 'إضافة PHPStan تفهم Laravel لاكتشاف الأخطاء دون تشغيل الكود.',
    problem: 'أخطاء أنواع واستدعاءات خاطئة تظهر فقط في الإنتاج.',
    whenToUse: ['كل مشروع Laravel، خاصة مع فريق.'],
    install: 'composer require --dev larastan/larastan',
    configuration: 'phpstan.neon يتضمن extension.neon، المسارات، والمستوى. انظر درس التحليل الساكن.',
    commands: [{ cmd: './vendor/bin/phpstan analyse', desc: 'تحليل' }, { cmd: './vendor/bin/phpstan analyse --generate-baseline', desc: 'baseline للمشاريع القديمة' }],
    features: ['فهم Eloquent والعلاقات', 'Facades', 'مستويات 0–10', 'Baseline'],
    code: [{ path: 'phpstan.neon', lang: 'text', responsibility: 'إعداد', code: `includes:
    - vendor/larastan/larastan/extension.neon
parameters:
    paths: [app/]
    level: 6` }],
    miniProject: { title: 'إدخال Larastan لمشروع قائم', steps: ['مستوى 5 + baseline', 'منع أخطاء جديدة في CI', 'تقليل الـ baseline أسبوعيًا', 'رفع المستوى تدريجيًا'] },
    mistakes: ['التجاهل الواسع بدل الإصلاح.'],
    security: ['يكتشف null غير المتوقع الذي قد يسبب أعطالًا.'],
    alternatives: ['Psalm', 'PhpStorm inspections'],
    docs: 'https://github.com/larastan/larastan',
    compat: { summary: 'v3 مبني على PHPStan 2.', rows: [{ pkg: '^3.0', laravel: '11 – 12+', php: '8.2+' }], checked: CHECKED }
  },
  {
    id: 'pint', name: 'laravel/pint', category: 'quality', official: true,
    what: 'منسّق كود PHP رسمي بإعدادات Laravel افتراضيًا، مثبت مع المشاريع الجديدة.',
    problem: 'اختلاف أنماط الكتابة في الفريق ونقاشات المراجعة حول التنسيق.',
    whenToUse: ['دائمًا.'],
    install: 'composer require laravel/pint --dev  # already included in new apps',
    configuration: 'pint.json: {"preset": "laravel"} وقواعد إضافية.',
    commands: [{ cmd: './vendor/bin/pint', desc: 'تنسيق' }, { cmd: './vendor/bin/pint --test', desc: 'فحص فقط (CI)' }, { cmd: './vendor/bin/pint --dirty', desc: 'الملفات المعدلة فقط' }],
    features: ['Presets: laravel, psr12, per', 'قواعد PHP-CS-Fixer'],
    code: [{ path: 'pint.json', lang: 'json', responsibility: 'إعداد', code: `{
    "preset": "laravel",
    "rules": {
        "declare_strict_types": true
    }
}` }],
    miniProject: { title: 'توحيد التنسيق', steps: ['pint.json', 'تشغيل pint على المشروع في commit مستقل', 'pint --test في CI'] },
    mistakes: ['خلط تنسيق ضخم مع تغييرات وظيفية في نفس الـ commit.'],
    security: [], alternatives: ['PHP-CS-Fixer مباشرة', 'PHP_CodeSniffer'],
    docs: 'https://laravel.com/docs/12.x/pint',
    compat: { summary: 'رسمية.', rows: [{ pkg: '^1.0', laravel: 'أي إصدار', php: '8.1+' }], checked: CHECKED }
  },
  {
    id: 'cashier', name: 'laravel/cashier (Stripe)', category: 'payments', official: true,
    what: 'واجهة Laravel الرسمية لاشتراكات Stripe: إنشاء العملاء، الاشتراكات، الفواتير، Checkout، و Webhooks موقعة.',
    problem: 'منطق الاشتراكات (تجربة، ترقية، إلغاء، فشل الدفع) معقد جدًا لكتابته يدويًا.',
    whenToUse: ['اشتراكات SaaS عبر Stripe في دولة مدعومة من Stripe.'],
    whenNot: ['دولتك أو عملتك غير مدعومة من Stripe — اختر بوابة محلية (مثل Paymob أو Tap أو HyperPay أو Moyasar حسب الدولة) عبر SDK الرسمي للمزود.', 'مدفوعات لمرة واحدة بسيطة — SDK المزود مباشرة قد يكفي.'],
    install: `composer require laravel/cashier
php artisan vendor:publish --tag="cashier-migrations"
php artisan migrate`,
    configuration: '.env: STRIPE_KEY, STRIPE_SECRET, STRIPE_WEBHOOK_SECRET. أضف Billable إلى User. Cashier يسجل مسار /stripe/webhook ويتحقق من التوقيع.',
    commands: [{ cmd: 'php artisan cashier:webhook', desc: 'إنشاء Webhook في Stripe بالأحداث المطلوبة' }, { cmd: 'stripe listen --forward-to localhost/stripe/webhook', desc: 'اختبار Webhooks محليًا (Stripe CLI)' }],
    features: ['Subscriptions و Trials و Proration', 'Stripe Checkout', 'Invoices PDF', 'Webhooks موقعة', 'Customer portal'],
    code: [{
      path: 'app/Http/Controllers/BillingController.php', lang: 'php', responsibility: 'الاشتراك عبر Checkout',
      code: `public function subscribe(Request $request)
{
    return $request->user()
        ->newSubscription('default', config('billing.prices.pro_monthly'))
        ->trialDays(14)
        ->checkout([
            'success_url' => route('billing.success'),
            'cancel_url' => route('billing.plans'),
        ]);
}`,
      notes: [{ lines: '4', text: 'معرّف السعر من الإعدادات لا من الطلب.' }, { lines: '6-9', text: 'تحويل لصفحة Stripe المستضافة — لا تمر بيانات البطاقة على خادمك.' }]
    }, {
      path: 'payments-principles', lang: 'text', responsibility: 'مبادئ أي تكامل دفع (بأي بوابة)',
      code: `1. Never store card numbers. Use the provider's hosted page or tokens.
2. Verify every webhook signature (HMAC) before trusting it.
3. Make webhook handling idempotent: store provider event IDs (unique) and skip duplicates.
4. Model payment states explicitly: pending -> paid | failed | refunded.
5. The webhook (server-to-server) is the source of truth, not the browser redirect.
6. Log every request/response (without secrets) in a payment_logs table.
7. Use idempotency keys when creating charges, so retries never double-charge.`
    }],
    miniProject: { title: 'دفع آمن مع Webhooks', steps: ['جدول payments بحالات واضحة و provider_event_id فريد', 'Checkout مستضاف', 'Webhook موقع يحدّث الحالة بشكل Idempotent', 'payment_logs لكل حدث', 'اختبارات Webhook مكرر وتوقيع خاطئ'] },
    mistakes: ['تحديث الطلب كـ "مدفوع" عند العودة من المتصفح بدل الـ Webhook.', 'معالجة Webhook مكرر مرتين.'],
    security: ['تحقق التوقيع إلزامي.', 'لا تخزين لبيانات البطاقات (PCI-DSS).', 'الأسعار من الخادم فقط.'],
    alternatives: ['Cashier Paddle', 'SDK رسمي لبوابة محلية', 'Omnipay (طبقة موحدة لعدة بوابات — تحقق من صيانة السائق الذي تحتاجه)'],
    docs: 'https://laravel.com/docs/12.x/billing',
    compat: { summary: 'اختر بوابة الدفع حسب دعم دولتك وعملتك أولًا، ثم الحزمة.', rows: [{ pkg: '^15.0', laravel: '10 – 12', php: '8.1+' }], checked: CHECKED }
  },
  {
    id: 'tenancy', name: 'stancl/tenancy', category: 'tenancy',
    what: 'تعدد المستأجرين تلقائيًا: كل مستأجر بقاعدة بيانات (أو بادئة/أعمدة) خاصة، مع تبديل الكاش والتخزين والطوابير حسب المستأجر، والتعرّف عبر النطاق أو المسار.',
    problem: 'SaaS يخدم شركات متعددة: عزل البيانات يدويًا بـ where(company_id) في كل استعلام عرضة للتسريب.',
    whenToUse: ['SaaS يتطلب عزلًا قويًا (قاعدة لكل عميل).', 'نطاقات فرعية لكل عميل (acme.app.com).'],
    whenNot: ['تطبيق صغير بعدد عملاء قليل — عمود company_id + Global Scope + Policies أبسط.'],
    install: `composer require stancl/tenancy
php artisan tenancy:install
php artisan migrate`,
    configuration: 'config/tenancy.php: central_domains، bootstrappers (Database, Cache, Filesystem, Queue). routes/tenant.php لمسارات المستأجرين. Tenant model مخصص اختياري.',
    commands: [{ cmd: 'php artisan tenants:migrate', desc: 'تشغيل migrations لكل المستأجرين' }, { cmd: 'php artisan tenants:seed', desc: 'بذور لكل المستأجرين' }, { cmd: 'php artisan tenants:run {command}', desc: 'أمر Artisan لكل مستأجر' }],
    features: ['Multi-database أو Single-database', 'Identification: domain, subdomain, path, request data', 'Bootstrappers لعزل الكاش والملفات والطوابير', 'Events لإنشاء قاعدة المستأجر'],
    code: [{ path: 'routes/tenant.php', lang: 'php', responsibility: 'مسارات المستأجر', code: `<?php

use Illuminate\\Support\\Facades\\Route;
use Stancl\\Tenancy\\Middleware\\InitializeTenancyByDomain;
use Stancl\\Tenancy\\Middleware\\PreventAccessFromCentralDomains;

Route::middleware(['web', InitializeTenancyByDomain::class, PreventAccessFromCentralDomains::class])
    ->group(function () {
        Route::get('/', fn () => 'Tenant: '.tenant('id'));
    });`, notes: [{ lines: '7', text: 'يحدد المستأجر من النطاق ويبدّل الاتصال بقاعدة بياناته.' }] }],
    miniProject: { title: 'معمارية SaaS', steps: ['تطبيق مركزي للتسجيل والفوترة', 'إنشاء مستأجر + قاعدة + نطاق عند الاشتراك (Job)', 'routes/tenant.php للتطبيق', 'tenants:migrate في النشر', 'اختبارات عزل: مستأجر لا يرى بيانات آخر'] },
    mistakes: ['Jobs بدون سياق المستأجر.', 'تخزين ملفات المستأجرين في مسار مشترك.'],
    security: ['العزل على مستوى قاعدة البيانات أقوى من where.', 'اختبر التسريب بين المستأجرين صراحة.'],
    alternatives: ['spatie/laravel-multitenancy', 'Filament Tenancy (single database)', 'Global Scope + company_id'],
    docs: 'https://tenancyforlaravel.com/docs/v3',
    compat: { summary: 'v3 المستقر يدعم Laravel 10–13. v4 (PHP 8.4+ و Laravel 12+) لا يملك إصدارًا مستقرًا على Packagist بعد.', rows: [{ pkg: '^3.10', laravel: '10 – 13', php: '8.0+' }, { pkg: 'v4 (pre-release)', laravel: '12+', php: '8.4+', note: 'غير مستقر بعد' }], checked: CHECKED }
  },
]

export const packageById = Object.fromEntries(packages.map(p => [p.id, p])) as Record<string, PackageInfo>
