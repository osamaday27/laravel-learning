import type { CodeFile, Difficulty } from '@/types'

export interface ProjectStep { title: string; detail: string; files?: CodeFile[] }

export interface Project {
  id: string
  number: string
  title: string
  titleAr: string
  difficulty: Difficulty
  summary: string
  stack: string[]
  requirements: string[]
  functional: string[]
  nonFunctional: string[]
  erd: string
  architecture: string
  folders: string
  roadmap: string[]
  implementation: ProjectStep[]
  testing: CodeFile
  security: string[]
  deployment: string[]
}

export interface PlannedProject { id: string; number: string; titleAr: string; title: string; difficulty: Difficulty; modules: string[] }

export const plannedProjects: PlannedProject[] = [
  { id: 'gym', number: '03', title: 'Gym Management System', titleAr: 'نظام إدارة صالة رياضية', difficulty: 'intermediate', modules: ['Members', 'Coaches', 'Subscriptions', 'Attendance', 'Payments', 'Reports'] },
  { id: 'hospital', number: '05', title: 'Hospital Management System', titleAr: 'نظام إدارة مستشفى', difficulty: 'advanced', modules: ['Doctors', 'Patients', 'Clinics', 'Appointments', 'Visits', 'Medical Records', 'Laboratory', 'Billing', 'Roles'] },
  { id: 'erp', number: '06', title: 'ERP System', titleAr: 'نظام ERP', difficulty: 'advanced', modules: ['Customers', 'Suppliers', 'Purchases', 'Inventory', 'Sales', 'Invoices', 'Collections', 'Treasury', 'Expenses', 'Accounting Reports', 'Audit Logs'] },
]

export const projects: Project[] = [
  {
    id: 'blog', number: '01', title: 'Blog System', titleAr: 'نظام مدونة', difficulty: 'beginner',
    summary: 'مدونة متعددة الكتّاب: مقالات بتصنيفات ووسوم، تعليقات بمراجعة، ومصادقة وصلاحيات (كاتب/محرر).',
    stack: ['Laravel 12', 'Livewire starter kit', 'Blade', 'MySQL/SQLite', 'Pest'],
    requirements: ['الزوار يقرأون المقالات المنشورة ويبحثون ويتصفحون حسب التصنيف والوسم.', 'الكتّاب يكتبون مسودات وينشرونها.', 'المحررون يراجعون التعليقات ويعدّلون أي مقال.'],
    functional: ['تسجيل ودخول (حزمة البداية)', 'CRUD للمقالات مع slug فريد وصورة غلاف', 'تصنيف واحد ووسوم متعددة لكل مقال', 'تعليقات تحتاج موافقة', 'صفحات: الرئيسية، المقال، التصنيف، الوسم، البحث'],
    nonFunctional: ['الصفحة الرئيسية < 300ms (كاش + Eager loading)', 'روابط ودّية للـ SEO', 'حماية XSS في التعليقات', 'اختبارات للمسارات الحرجة'],
    erd: `erDiagram
  USERS ||--o{ POSTS : writes
  CATEGORIES ||--o{ POSTS : groups
  POSTS ||--o{ COMMENTS : has
  USERS ||--o{ COMMENTS : writes
  POSTS }o--o{ TAGS : "post_tag"
  USERS { bigint id string name string email string role }
  POSTS { bigint id bigint user_id bigint category_id string title string slug text body timestamp published_at }
  COMMENTS { bigint id bigint post_id bigint user_id text body boolean approved }`,
    architecture: `flowchart LR
  V[Visitor] --> R[Routes web.php]
  R --> PC[PostController public]
  R --> LW[Livewire: Admin PostForm / CommentModeration]
  PC --> M[(Post, Category, Tag, Comment)]
  LW --> P{PostPolicy}
  P --> M
  PC --> C[(Cache: home page)]`,
    folders: `app/
  Http/Controllers/PostController.php      # public pages
  Livewire/Admin/Posts/PostIndex.php       # table + search
  Livewire/Admin/Posts/PostForm.php        # create/edit
  Livewire/Admin/CommentModeration.php
  Livewire/Forms/PostForm.php              # form object
  Models/{Post,Category,Tag,Comment}.php
  Models/Concerns/HasSlug.php
  Policies/PostPolicy.php
database/migrations/ factories/ seeders/
resources/views/posts/ livewire/admin/
tests/Feature/{PublicPagesTest,PostPolicyTest,CommentTest}.php`,
    roadmap: ['المخطط: Migrations + Models + علاقات + Factories', 'الصفحات العامة: index, show, category, tag مع Eager loading', 'Livewire: جدول المقالات + نموذج الإنشاء/التعديل', 'التعليقات والمراجعة', 'الصلاحيات (Policy) والأدوار', 'الكاش للصفحة الرئيسية وإبطاله عند النشر', 'الاختبارات ثم النشر'],
    implementation: [
      { title: 'Migration المقالات والوسوم', detail: 'مفاتيح أجنبية، slug فريد، وفهرس على published_at للترتيب.', files: [{ path: 'database/migrations/xxxx_create_posts_table.php', lang: 'php', code: `Schema::create('posts', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained()->cascadeOnDelete();
    $table->foreignId('category_id')->constrained()->restrictOnDelete();
    $table->string('title');
    $table->string('slug')->unique();
    $table->longText('body');
    $table->string('cover_path')->nullable();
    $table->timestamp('published_at')->nullable()->index();
    $table->timestamps();
});

Schema::create('post_tag', function (Blueprint $table) {
    $table->foreignId('post_id')->constrained()->cascadeOnDelete();
    $table->foreignId('tag_id')->constrained()->cascadeOnDelete();
    $table->primary(['post_id', 'tag_id']);
});` }] },
      { title: 'Model بعلاقات ونطاق النشر', detail: 'HasSlug من درس Traits، و scopePublished يستخدم في كل الصفحات العامة.', files: [{ path: 'app/Models/Post.php', lang: 'php', code: `<?php

namespace App\\Models;

use App\\Models\\Concerns\\HasSlug;
use Illuminate\\Database\\Eloquent\\Builder;
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Relations\\BelongsTo;
use Illuminate\\Database\\Eloquent\\Relations\\BelongsToMany;
use Illuminate\\Database\\Eloquent\\Relations\\HasMany;

class Post extends Model
{
    use HasFactory, HasSlug;

    protected $fillable = ['title', 'body', 'category_id', 'cover_path'];

    protected function casts(): array
    {
        return ['published_at' => 'datetime'];
    }

    public function author(): BelongsTo { return $this->belongsTo(User::class, 'user_id'); }
    public function category(): BelongsTo { return $this->belongsTo(Category::class); }
    public function tags(): BelongsToMany { return $this->belongsToMany(Tag::class); }
    public function comments(): HasMany { return $this->hasMany(Comment::class); }

    public function scopePublished(Builder $query): void
    {
        $query->whereNotNull('published_at')->where('published_at', '<=', now());
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}` }] },
      { title: 'الصفحات العامة', detail: 'استعلامان فقط للقائمة بفضل with و withCount، وكاش للرئيسية.', files: [{ path: 'app/Http/Controllers/PostController.php', lang: 'php', code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Post;
use Illuminate\\Support\\Facades\\Cache;

class PostController extends Controller
{
    public function index()
    {
        $posts = Cache::remember('home.posts.page.'.request()->integer('page', 1), now()->addMinutes(10), fn () =>
            Post::published()
                ->with(['author:id,name', 'category:id,name,slug'])
                ->withCount(['comments' => fn ($q) => $q->where('approved', true)])
                ->latest('published_at')
                ->paginate(10));

        return view('posts.index', compact('posts'));
    }

    public function show(Post $post)
    {
        abort_unless($post->published_at?->isPast(), 404);

        $post->load(['author:id,name', 'tags:id,name,slug',
            'comments' => fn ($q) => $q->where('approved', true)->with('user:id,name')->latest()]);

        return view('posts.show', compact('post'));
    }
}` }] },
      { title: 'نموذج المقال بـ Livewire', detail: 'Form Object + مزامنة الوسوم + التفويض.', files: [{ path: 'app/Livewire/Admin/Posts/PostForm.php', lang: 'php', code: `<?php

namespace App\\Livewire\\Admin\\Posts;

use App\\Models\\Post;
use Illuminate\\Support\\Facades\\Cache;
use Livewire\\Attributes\\Validate;
use Livewire\\Component;

class PostForm extends Component
{
    public ?Post $post = null;

    #[Validate('required|string|max:200')]
    public string $title = '';
    #[Validate('required|string|min:50')]
    public string $body = '';
    #[Validate('required|exists:categories,id')]
    public ?int $categoryId = null;
    #[Validate(['tagIds' => 'array', 'tagIds.*' => 'integer|exists:tags,id'])]
    public array $tagIds = [];

    public function mount(?Post $post = null): void
    {
        if ($post?->exists) {
            $this->authorize('update', $post);
            $this->post = $post;
            $this->fill(['title' => $post->title, 'body' => $post->body, 'categoryId' => $post->category_id]);
            $this->tagIds = $post->tags()->pluck('tags.id')->all();
        } else {
            $this->authorize('create', Post::class);
        }
    }

    public function save(bool $publish = false)
    {
        $this->post ? $this->authorize('update', $this->post) : $this->authorize('create', Post::class);
        $this->validate();

        $post = $this->post ?? new Post(['title' => $this->title]);
        $post->fill(['title' => $this->title, 'body' => $this->body, 'category_id' => $this->categoryId]);
        $post->user_id ??= auth()->id();
        if ($publish && ! $post->published_at) {
            $post->published_at = now();
        }
        $post->save();
        $post->tags()->sync($this->tagIds);

        Cache::forget('home.posts.page.1');

        return $this->redirectRoute('admin.posts.index', navigate: true);
    }

    public function render()
    {
        return view('livewire.admin.posts.post-form', [
            'categories' => \\App\\Models\\Category::orderBy('name')->get(['id', 'name']),
            'tags' => \\App\\Models\\Tag::orderBy('name')->get(['id', 'name']),
        ]);
    }
}` }] },
      { title: 'Policy', detail: 'الكاتب يعدّل مقالاته فقط، المحرر يعدّل الكل.', files: [{ path: 'app/Policies/PostPolicy.php', lang: 'php', code: `<?php

namespace App\\Policies;

use App\\Models\\Post;
use App\\Models\\User;

class PostPolicy
{
    public function create(User $user): bool
    {
        return in_array($user->role, ['writer', 'editor'], true);
    }

    public function update(User $user, Post $post): bool
    {
        return $user->role === 'editor' || $post->user_id === $user->id;
    }

    public function delete(User $user, Post $post): bool
    {
        return $user->role === 'editor';
    }
}` }] },
    ],
    testing: { path: 'tests/Feature/PostPolicyTest.php', lang: 'php', code: `<?php

use App\\Livewire\\Admin\\Posts\\PostForm;
use App\\Models\\Post;
use App\\Models\\User;
use Livewire\\Livewire;

it('hides unpublished posts from visitors', function () {
    $post = Post::factory()->create(['published_at' => null]);
    $this->get(route('posts.show', $post))->assertNotFound();
});

it('prevents a writer from editing another writer post', function () {
    $post = Post::factory()->create();
    $other = User::factory()->create(['role' => 'writer']);

    $this->actingAs($other);
    Livewire::test(PostForm::class, ['post' => $post])->assertForbidden();
});

it('lets an editor publish', function () {
    $editor = User::factory()->create(['role' => 'editor']);
    $post = Post::factory()->create(['published_at' => null]);

    $this->actingAs($editor);
    Livewire::test(PostForm::class, ['post' => $post])->call('save', true);

    expect($post->fresh()->published_at)->not->toBeNull();
});` },
    security: ['التعليقات تُعرض بـ {{ }} فقط (لا HTML).', 'Rate limiting على إضافة التعليقات.', 'تحقق من صور الغلاف (image, max).', 'Policies في كل فعل Livewire.'],
    deployment: ['composer install --no-dev -o', 'npm ci && npm run build', 'php artisan migrate --force', 'php artisan optimize', 'php artisan storage:link', 'APP_DEBUG=false و APP_ENV=production'],
  },
  {
    id: 'crm', number: '02', title: 'CRM System', titleAr: 'نظام إدارة علاقات العملاء', difficulty: 'intermediate',
    summary: 'CRM لفريق مبيعات: عملاء، فرص بيع (Leads)، موظفون، مهام ومتابعات، سجل نشاط، وصلاحيات — مبني بالكامل بـ Livewire.',
    stack: ['Laravel 12', 'Livewire 3', 'spatie/laravel-permission', 'spatie/laravel-activitylog', 'Pest'],
    requirements: ['المندوب يدير عملاءه وفرصه ومهامه.', 'المدير يرى كل الفريق ويعيد توزيع الفرص.', 'تذكيرات تلقائية بالمتابعات المستحقة.'],
    functional: ['عملاء: CRUD، بحث، فلاتر، تعيين لمندوب', 'Leads بمراحل (new, contacted, qualified, won, lost) ولوحة Kanban', 'مهام ومتابعات بتواريخ استحقاق', 'تذكير يومي بالبريد بالمتابعات المستحقة (Scheduler + Queue)', 'سجل نشاط لكل عميل', 'أدوار: admin, manager, sales'],
    nonFunctional: ['جدول العملاء يدعم 100 ألف سجل بترقيم وفهارس', 'عزل: المندوب لا يرى عملاء غيره', 'كل تغيير مهم مسجل'],
    erd: `erDiagram
  USERS ||--o{ CUSTOMERS : owns
  CUSTOMERS ||--o{ LEADS : has
  USERS ||--o{ LEADS : "assigned to"
  LEADS ||--o{ FOLLOW_UPS : schedules
  USERS ||--o{ TASKS : "assigned to"
  CUSTOMERS ||--o{ TASKS : about
  CUSTOMERS { bigint id bigint owner_id string name string email string phone string status }
  LEADS { bigint id bigint customer_id bigint assignee_id string stage decimal value date expected_close }
  FOLLOW_UPS { bigint id bigint lead_id datetime due_at string note timestamp done_at }`,
    architecture: `flowchart LR
  U[Sales rep] --> LW[Livewire pages]
  LW --> A[Actions: AssignLead, MoveLeadStage]
  A --> M[(Eloquent models)]
  A --> E[Events: LeadStageChanged]
  E --> L[Listeners: log activity]
  S[Scheduler daily] --> J[Job: SendDueFollowUpsDigest] --> Q[[Queue]] --> Mail[Mail]`,
    folders: `app/
  Actions/Leads/{AssignLead,MoveLeadStage}.php
  Livewire/Customers/{CustomerIndex,CustomerForm,CustomerShow}.php
  Livewire/Leads/LeadBoard.php           # kanban
  Livewire/Tasks/MyTasks.php
  Jobs/SendDueFollowUpsDigest.php
  Models/{Customer,Lead,FollowUp,Task}.php
  Models/Scopes/VisibleToUser.php
  Policies/{CustomerPolicy,LeadPolicy}.php
routes/console.php                       # schedule`,
    roadmap: ['Models + علاقات + Factories + Seeder للأدوار', 'CustomerIndex: بحث وفلاتر وترتيب وترقيم و #[Url]', 'CustomerForm بكائن نموذج', 'LeadBoard (Kanban) مع MoveLeadStage', 'المهام والمتابعات', 'Activity log', 'Scheduler + Job للتذكيرات', 'Policies + اختبارات العزل'],
    implementation: [
      { title: 'رؤية البيانات حسب الدور', detail: 'Scope محلي يستخدم في كل القوائم (أوضح من Global Scope هنا لأنه يعتمد على المستخدم).', files: [{ path: 'app/Models/Customer.php', lang: 'php', code: `public function scopeVisibleTo(Builder $query, User $user): void
{
    if ($user->hasAnyRole(['admin', 'manager'])) {
        return;
    }
    $query->where('owner_id', $user->id);
}` }] },
      { title: 'نقل الفرصة بين المراحل', detail: 'Action مع قواعد انتقال وتسجيل الحدث.', files: [{ path: 'app/Actions/Leads/MoveLeadStage.php', lang: 'php', code: `<?php

namespace App\\Actions\\Leads;

use App\\Models\\Lead;
use App\\Models\\User;
use Illuminate\\Validation\\ValidationException;

class MoveLeadStage
{
    private const ALLOWED = [
        'new' => ['contacted', 'lost'],
        'contacted' => ['qualified', 'lost'],
        'qualified' => ['won', 'lost'],
    ];

    public function handle(Lead $lead, string $to, User $by): Lead
    {
        if (! in_array($to, self::ALLOWED[$lead->stage] ?? [], true)) {
            throw ValidationException::withMessages(['stage' => "لا يمكن النقل من {$lead->stage} إلى {$to}"]);
        }

        $from = $lead->stage;
        $lead->update(['stage' => $to, 'closed_at' => in_array($to, ['won', 'lost'], true) ? now() : null]);

        activity('leads')->causedBy($by)->performedOn($lead)
            ->withProperties(['from' => $from, 'to' => $to])->log('stage changed');

        return $lead;
    }
}` }] },
      { title: 'Kanban بـ Livewire', detail: 'المراحل كأعمدة، والنقل يستدعي الـ Action بعد التفويض.', files: [{ path: 'app/Livewire/Leads/LeadBoard.php', lang: 'php', code: `<?php

namespace App\\Livewire\\Leads;

use App\\Actions\\Leads\\MoveLeadStage;
use App\\Models\\Lead;
use Livewire\\Attributes\\Computed;
use Livewire\\Component;

class LeadBoard extends Component
{
    public const STAGES = ['new', 'contacted', 'qualified', 'won', 'lost'];

    #[Computed]
    public function columns()
    {
        return Lead::query()
            ->visibleTo(auth()->user())
            ->with('customer:id,name')
            ->whereIn('stage', self::STAGES)
            ->latest()
            ->get()
            ->groupBy('stage');
    }

    public function move(int $leadId, string $to, MoveLeadStage $action): void
    {
        $lead = Lead::findOrFail($leadId);
        $this->authorize('update', $lead);
        $action->handle($lead, $to, auth()->user());
        unset($this->columns);
        $this->dispatch('notify', message: 'تم نقل الفرصة');
    }

    public function render()
    {
        return view('livewire.leads.lead-board');
    }
}` }] },
      { title: 'تذكير يومي مجدول', detail: 'Scheduler يرسل Job للطابور لكل مندوب لديه متابعات مستحقة.', files: [{ path: 'routes/console.php', lang: 'php', code: `<?php

use App\\Jobs\\SendDueFollowUpsDigest;
use App\\Models\\User;
use Illuminate\\Support\\Facades\\Schedule;

Schedule::call(function () {
    User::role('sales')
        ->whereHas('followUps', fn ($q) => $q->whereNull('done_at')->whereDate('due_at', '<=', today()))
        ->each(fn (User $user) => SendDueFollowUpsDigest::dispatch($user));
})->dailyAt('08:00')->name('follow-ups-digest')->withoutOverlapping();` }] },
    ],
    testing: { path: 'tests/Feature/LeadBoardTest.php', lang: 'php', code: `<?php

use App\\Livewire\\Leads\\LeadBoard;
use App\\Models\\Lead;
use App\\Models\\User;
use Livewire\\Livewire;

it('rejects invalid stage transitions', function () {
    $rep = User::factory()->create()->assignRole('sales');
    $lead = Lead::factory()->for($rep, 'assignee')->create(['stage' => 'new']);

    $this->actingAs($rep);
    Livewire::test(LeadBoard::class)
        ->call('move', $lead->id, 'won')
        ->assertHasErrors('stage');
});

it('does not show other reps leads', function () {
    $rep = User::factory()->create()->assignRole('sales');
    Lead::factory()->create(['title' => 'Secret deal']);

    $this->actingAs($rep);
    Livewire::test(LeadBoard::class)->assertDontSee('Secret deal');
});` },
    security: ['Scope visibleTo + Policies معًا.', '#[Locked] لأي معرّف في المكونات.', 'سجل نشاط غير قابل للتعديل من الواجهة.', 'Rate limiting على التصدير.'],
    deployment: ['Supervisor لـ queue:work', 'Cron: * * * * * php artisan schedule:run', 'php artisan queue:restart بعد كل نشر', 'نسخ احتياطي يومي لقاعدة البيانات'],
  },
  {
    id: 'ecommerce', number: '04', title: 'E-Commerce System', titleAr: 'نظام تجارة إلكترونية', difficulty: 'advanced',
    summary: 'متجر كامل: منتجات وتصنيفات، سلة، كوبونات، طلبات بمخزون محمي من البيع الزائد، دفع عبر بوابة مع Webhooks، إشعارات في الطابور، ولوحة إدارة.',
    stack: ['Laravel 12', 'Livewire 3', 'Redis (cache + queue)', 'Horizon', 'Payment gateway SDK', 'Pest'],
    requirements: ['الزائر يتصفح ويضيف للسلة دون تسجيل.', 'الدفع والطلب للمسجلين.', 'الإدارة تدير المنتجات والطلبات والكوبونات.'],
    functional: ['كتالوج ببحث وفلاتر', 'سلة في الجلسة تنتقل للحساب عند الدخول', 'كوبونات (نسبة/مبلغ، حد أدنى، صلاحية، عدد استخدامات)', 'Checkout بمعاملة وقفل مخزون', 'دفع خارجي مع Webhook موقّع و Idempotency', 'إشعارات الطلب في الطابور', 'لوحة إدارة (Filament أو Livewire)'],
    nonFunctional: ['لا بيع زائد تحت الضغط', 'لا خصم مزدوج', 'صفحة المنتج < 300ms مع الكاش', 'اختبارات كاملة لعملية الدفع'],
    erd: `erDiagram
  CATEGORIES ||--o{ PRODUCTS : contains
  USERS ||--o{ ORDERS : places
  ORDERS ||--|{ ORDER_ITEMS : has
  PRODUCTS ||--o{ ORDER_ITEMS : "sold as"
  COUPONS ||--o{ ORDERS : "applied to"
  ORDERS ||--o{ PAYMENTS : "paid by"
  PRODUCTS { bigint id string sku decimal price int stock boolean is_active }
  ORDERS { bigint id bigint user_id string status decimal subtotal decimal discount decimal total }
  PAYMENTS { bigint id bigint order_id string provider string provider_ref string status json payload }
  COUPONS { bigint id string code string type decimal value int max_uses int used }`,
    architecture: `flowchart LR
  C[Customer] --> LW[Livewire: Catalog / Cart / Checkout]
  LW --> CA[CheckoutAction: transaction + lockForUpdate]
  CA --> DB[(MySQL)]
  CA --> PG[Payment gateway hosted page]
  PG -->|signed webhook| WH[WebhookController]
  WH --> MP[MarkOrderPaid - idempotent]
  MP --> EV[OrderPaid event]
  EV --> Q[[Redis queue]] --> W[Workers: email, invoice PDF, ERP sync]`,
    folders: `app/
  Actions/Checkout/{CheckoutAction,ApplyCoupon,MarkOrderPaid}.php
  Http/Controllers/PaymentWebhookController.php
  Livewire/Shop/{Catalog,ProductPage,CartPanel,Checkout}.php
  Services/Cart/CartService.php
  Services/Payments/{PaymentGateway(interface),GatewayX}.php
  Events/OrderPaid.php  Listeners/{SendReceipt,GenerateInvoice}.php
  Models/{Product,Order,OrderItem,Payment,Coupon}.php
tests/Feature/Checkout/*.php`,
    roadmap: ['الكتالوج والتصنيفات', 'السلة (CartService + Livewire)', 'الكوبونات وقواعدها', 'CheckoutAction بمعاملة', 'تكامل الدفع والـ Webhook', 'الأحداث والطوابير', 'لوحة الإدارة', 'اختبارات Checkout الشاملة'],
    implementation: [
      { title: 'Checkout الآمن', detail: 'انظر درس Transactions لـ CheckoutAction الكامل (قفل المخزون + afterCommit). هنا تطبيق الكوبون داخل نفس المعاملة.', files: [{ path: 'app/Actions/Checkout/ApplyCoupon.php', lang: 'php', code: `<?php

namespace App\\Actions\\Checkout;

use App\\Models\\Coupon;
use Illuminate\\Validation\\ValidationException;

class ApplyCoupon
{
    /** must be called inside the checkout DB transaction */
    public function handle(string $code, float $subtotal): array
    {
        $coupon = Coupon::where('code', strtoupper($code))->lockForUpdate()->first();

        if (! $coupon || ! $coupon->is_active || $coupon->expires_at?->isPast()) {
            throw ValidationException::withMessages(['coupon' => 'الكوبون غير صالح.']);
        }
        if ($coupon->max_uses !== null && $coupon->used >= $coupon->max_uses) {
            throw ValidationException::withMessages(['coupon' => 'انتهت مرات استخدام الكوبون.']);
        }
        if ($subtotal < $coupon->min_subtotal) {
            throw ValidationException::withMessages(['coupon' => 'لم تصل للحد الأدنى للطلب.']);
        }

        $discount = $coupon->type === 'percent'
            ? round($subtotal * $coupon->value / 100, 2)
            : min((float) $coupon->value, $subtotal);

        $coupon->increment('used');

        return [$coupon, $discount];
    }
}` }] },
      { title: 'Webhook موقّع و Idempotent', detail: 'المصدر الوحيد للحقيقة في حالة الدفع. التوقيع بـ HMAC، والأحداث المكررة تُتجاهل بقيد فريد.', files: [{ path: 'app/Http/Controllers/PaymentWebhookController.php', lang: 'php', code: `<?php

namespace App\\Http\\Controllers;

use App\\Actions\\Checkout\\MarkOrderPaid;
use App\\Models\\PaymentEvent;
use Illuminate\\Database\\UniqueConstraintViolationException;
use Illuminate\\Http\\Request;

class PaymentWebhookController extends Controller
{
    public function __invoke(Request $request, MarkOrderPaid $markPaid)
    {
        $payload = $request->getContent();
        $expected = hash_hmac('sha256', $payload, config('services.gateway.webhook_secret'));

        if (! hash_equals($expected, (string) $request->header('X-Signature'))) {
            abort(401);
        }

        $event = $request->json()->all();

        try {
            PaymentEvent::create(['provider_event_id' => $event['id'], 'type' => $event['type'], 'payload' => $event]);
        } catch (UniqueConstraintViolationException) {
            return response()->noContent(); // duplicate delivery: already processed
        }

        if ($event['type'] === 'payment.succeeded') {
            $markPaid->handle($event['data']['order_reference'], $event['data']['payment_id'], (int) $event['data']['amount']);
        }

        return response()->noContent();
    }
}
// route: Route::post('/webhooks/payments', PaymentWebhookController::class) — exclude it from CSRF
// in bootstrap/app.php: $middleware->validateCsrfTokens(except: ['webhooks/*']);`, notes: [{ lines: '14-19', text: 'التحقق من توقيع HMAC على الجسم الخام بمقارنة آمنة زمنيًا. (صيغة الرأس والخوارزمية تختلف حسب البوابة — اتبع توثيقها.)' }, { lines: '23-27', text: 'قيد unique على provider_event_id يجعل المعالجة Idempotent حتى مع التسليم المكرر.' }, { lines: '30', text: 'MarkOrderPaid يتحقق أن المبلغ يطابق إجمالي الطلب قبل تغيير الحالة.' }] }] },
    ],
    testing: { path: 'tests/Feature/Checkout/WebhookTest.php', lang: 'php', code: `<?php

use App\\Models\\Order;

function signedPost($test, array $event) {
    $body = json_encode($event);
    $sig = hash_hmac('sha256', $body, config('services.gateway.webhook_secret'));
    return $test->call('POST', '/webhooks/payments', [], [], [], ['HTTP_X_SIGNATURE' => $sig, 'CONTENT_TYPE' => 'application/json'], $body);
}

it('rejects an invalid signature', function () {
    $this->postJson('/webhooks/payments', ['id' => 'evt_1'], ['X-Signature' => 'bad'])->assertUnauthorized();
});

it('marks the order paid once even if delivered twice', function () {
    $order = Order::factory()->create(['status' => 'pending', 'total' => 250, 'reference' => 'ORD1']);
    $event = ['id' => 'evt_1', 'type' => 'payment.succeeded', 'data' => ['order_reference' => 'ORD1', 'payment_id' => 'pay_1', 'amount' => 25000]];

    signedPost($this, $event)->assertNoContent();
    signedPost($this, $event)->assertNoContent();

    expect($order->fresh()->status)->toBe('paid');
    $this->assertDatabaseCount('payment_events', 1);
});` },
    security: ['لا بيانات بطاقات على الخادم (صفحة دفع مستضافة).', 'التحقق من التوقيع والمبلغ والعملة في الـ Webhook.', 'الأسعار والخصومات تُحسب في الخادم فقط.', 'Rate limiting على Checkout والكوبونات.', 'استثناء مسار الـ Webhook من CSRF فقط.'],
    deployment: ['Redis للكاش والطوابير والجلسات', 'Horizon تحت Supervisor + horizon:terminate عند النشر', 'HTTPS ورابط Webhook عام', 'مراقبة: Pulse أو APM', 'نسخ احتياطي ونقطة استرجاع'],
  },
]

export const projectById = Object.fromEntries(projects.map(p => [p.id, p])) as Record<string, Project>
