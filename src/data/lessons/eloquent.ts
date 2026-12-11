import type { LessonContent } from '@/types'

export const eloquent: Record<string, LessonContent> = {
  'migrations': {
    what: ['الـ Migrations ملفات PHP تصف تغييرات مخطط قاعدة البيانات (إنشاء جداول، إضافة أعمدة، فهارس) بشكل مرقّم زمنيًا، كأنها "Git لقاعدة البيانات". Schema Builder هو الواجهة التي تكتب بها هذه التغييرات بدون SQL خاص بمحرك معين.'],
    why: ['ليحصل كل مطور وكل بيئة (تطوير، اختبار، إنتاج) على نفس المخطط بأمر واحد، مع تاريخ واضح لكل تغيير.'],
    problem: ['إرسال ملفات SQL يدويًا بين الفريق، ونسيان تعديل في الإنتاج يسبب أعطالًا.'],
    internals: ['جدول migrations يسجل الملفات المنفذة ورقم الدفعة (batch). php artisan migrate ينفذ الجديدة فقط بالترتيب الزمني، و migrate:rollback يتراجع عن آخر دفعة بتنفيذ down().', 'الاتصال يُعرّف في config/database.php ويُقرأ من .env (DB_CONNECTION, DB_HOST...). في Laravel 11/12 الافتراضي SQLite للمشاريع الجديدة.', 'foreignId()->constrained() ينشئ عمودًا unsignedBigInteger ومفتاحًا أجنبيًا يستنتج الجدول من الاسم.'],
    whereFits: 'database/migrations، وتُنفذ قبل تشغيل التطبيق وأثناء النشر.',
    realWorld: 'جدول orders بمفتاح أجنبي للعميل، وفهرس مركب على (customer_id, status).',
    code: [{
      path: 'database/migrations/2025_01_10_000000_create_orders_table.php', lang: 'php', responsibility: 'إنشاء جدول الطلبات',
      code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('customer_id')->constrained()->cascadeOnUpdate()->restrictOnDelete();
            $table->string('reference', 20)->unique();
            $table->enum('status', ['pending', 'paid', 'shipped', 'cancelled'])->default('pending');
            $table->decimal('total', 12, 2)->default(0);
            $table->json('meta')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['customer_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};`,
      notes: [
        { lines: '7', text: 'Anonymous class migration (Laravel 9+) تتجنب تعارض أسماء الكلاسات.' },
        { lines: '12', text: 'id(): BIGINT unsigned auto-increment primary key.' },
        { lines: '13', text: 'مفتاح أجنبي لـ customers.id. restrictOnDelete يمنع حذف عميل لديه طلبات.' },
        { lines: '16', text: 'decimal للمال — لا تستخدم float للمبالغ المالية.' },
        { lines: '19-20', text: 'created_at/updated_at و deleted_at للحذف الناعم.' },
        { lines: '22', text: 'فهرس مركب للاستعلام الشائع: طلبات عميل بحالة معينة.' }
      ]
    }, {
      path: 'database/migrations/2025_02_01_000000_add_discount_to_orders_table.php', lang: 'php', responsibility: 'تعديل جدول موجود',
      code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->decimal('discount', 12, 2)->default(0)->after('total');
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn('discount');
        });
    }
};`,
      notes: [{ lines: '11-13', text: 'لا تعدّل Migration منفذة في الإنتاج؛ أنشئ واحدة جديدة.' }, { lines: '12', text: 'after() يعمل في MySQL/MariaDB فقط.' }]
    }],
    flow: ['php artisan make:migration create_orders_table', 'php artisan migrate ← ينفذ up() للملفات الجديدة ويسجلها في جدول migrations.', 'php artisan migrate:rollback ← ينفذ down() لآخر دفعة.'],
    expected: 'php artisan migrate:status يعرض الملفات كـ Ran.',
    mistakes: [
      { wrong: 'تعديل ملف Migration نُفّذ في الإنتاج.', fix: 'أنشئ Migration جديدة للتعديل.' },
      { wrong: 'float لأعمدة المال.', fix: 'decimal(12,2) أو تخزين القيمة بالقروش كعدد صحيح.' },
      { wrong: 'migrate:fresh على الإنتاج.', fix: 'يحذف كل الجداول! استخدمه محليًا فقط.' }
    ],
    security: ['لا تضع بيانات حساسة حقيقية في Migrations أو Seeders.', 'php artisan migrate --force مطلوب في الإنتاج (وهو تأكيد مقصود).'],
    performance: ['أضف فهارس للأعمدة المستخدمة في WHERE و JOIN و ORDER BY.', 'تعديل جداول ضخمة في الإنتاج قد يقفلها؛ خطط لنافذة صيانة أو أدوات Online Schema Change.'],
    exercise: { task: 'أنشئ Migrations لجداول categories و products (category_id مفتاح أجنبي، sku فريد، price decimal، stock unsignedInteger).' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'كيف تضيف عمودًا لجدول موجود في الإنتاج؟', options: ['تعديل Migration الإنشاء الأصلية', 'Migration جديدة بـ Schema::table', 'تعديل يدوي في phpMyAdmin', 'migrate:fresh'], answer: 1, explanation: 'Migrations المنفذة لا تُعاد؛ التغيير يجب أن يكون ملفًا جديدًا ليُنفذ في كل البيئات.' },
      { id: 'q2', type: 'mcq', question: 'أنسب نوع عمود لمبلغ مالي؟', options: ['float', 'double', 'decimal(12,2)', 'string'], answer: 2, explanation: 'float يسبب أخطاء تقريب (0.1 + 0.2 ≠ 0.3).' }
    ]
  },

  'eloquent-models': {
    what: ['Eloquent هو الـ ORM في Laravel: كل جدول يقابله Model، وكل صف كائن. بدل كتابة SQL تكتب Order::where(\'status\', \'paid\')->get().', 'الإسناد الجماعي (Mass Assignment) هو تمرير مصفوفة لـ create() أو update(). $fillable يحدد الأعمدة المسموح تعبئتها هكذا.'],
    why: ['كود أقصر وأوضح، وحماية من SQL Injection تلقائيًا، وعلاقات وأحداث و Casts مدمجة.'],
    problem: ['بدون $fillable: Order::create($request->all()) يسمح للمستخدم بإرسال total=0 أو status=paid.'],
    internals: ['الـ Model يستنتج اسم الجدول (Order ← orders) والمفتاح id. كل استعلام يُبنى عبر Eloquent Builder ويتحول لـ SQL مع Bindings (PDO prepared statements).', 'create() = new + fill() + save(). fill يتجاهل (أو يرمي استثناء مع preventSilentlyDiscardingAttributes) أي مفتاح غير موجود في $fillable.'],
    whereFits: 'app/Models، وتُستخدم في Controllers و Services و Livewire.',
    realWorld: 'Order Model بحقول قابلة للتعبئة، مع منع تعبئة status و total من الطلب مباشرة.',
    code: [{
      path: 'app/Models/Order.php', lang: 'php', responsibility: 'تعريف Model الطلب',
      code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\SoftDeletes;

class Order extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'customer_id',
        'reference',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'paid_at' => 'datetime',
            'meta' => 'array',
            'total' => 'decimal:2',
        ];
    }
}`,
      notes: [
        { lines: '11', text: 'HasFactory للاختبارات، SoftDeletes يجعل delete() يملأ deleted_at بدل الحذف.' },
        { lines: '13-17', text: 'status و total غير قابلة للإسناد الجماعي؛ تُحدد عبر منطق العمل فقط.' },
        { lines: '19-26', text: 'casts() كدالة (Laravel 11+) لتحويل الأنواع.' }
      ]
    }, {
      path: 'app/Http/Controllers/OrderController.php', lang: 'php', responsibility: 'استعلامات شائعة',
      code: `<?php

namespace App\\Http\\Controllers;

use App\\Http\\Requests\\StoreOrderRequest;
use App\\Models\\Order;
use Illuminate\\Support\\Str;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::query()
            ->where('status', 'paid')
            ->whereDate('paid_at', '>=', now()->subDays(30))
            ->orderByDesc('paid_at')
            ->paginate(25);

        return view('orders.index', compact('orders'));
    }

    public function store(StoreOrderRequest $request)
    {
        $order = Order::create([
            ...$request->validated(),
            'reference' => Str::upper(Str::random(10)),
        ]);
        $order->status = 'pending';
        $order->save();

        return redirect()->route('orders.show', $order);
    }
}`,
      notes: [{ lines: '13-17', text: 'يُترجم لـ SELECT ... WHERE status = ? AND date(paid_at) >= ? ORDER BY paid_at DESC LIMIT 25.' }, { lines: '24-27', text: 'الإسناد الجماعي للحقول المسموحة فقط.' }, { lines: '28-29', text: 'الحقول المحمية تُعيّن صراحة.' }]
    }],
    flow: ['Order::create([...]) ← fill (حسب $fillable) ← save ← INSERT مع bindings ← أحداث creating/created.'],
    mistakes: [
      { wrong: 'protected $guarded = []; مع create($request->all()).', fix: 'استخدم $fillable صريحًا و validated().' },
      { wrong: 'Order::all() ثم الفلترة في PHP.', fix: 'افلتر في قاعدة البيانات بـ where.' }
    ],
    security: ['$fillable خط دفاع ضد Mass Assignment.', 'Eloquent يستخدم Bindings؛ تجنّب whereRaw بدمج مدخلات المستخدم.'],
    performance: ['select([...]) لاختيار الأعمدة المطلوبة فقط في الجداول العريضة.', 'chunk()/lazy() لمعالجة ملايين السجلات دون نفاد الذاكرة.'],
    exercise: { task: 'أنشئ Product Model بـ $fillable مناسب و casts لـ price و is_active، واكتب استعلام المنتجات النشطة الأرخص من 100.' },
    quiz: [
      { id: 'q1', type: 'scenario', question: 'نموذج تسجيل يمرر $request->all() لـ User::create، والمستخدم يضيف is_admin=1. ما الحماية؟', options: ['CSRF', '$fillable بدون is_admin + validated()', 'HTTPS', 'Rate limiting'], answer: 1, explanation: 'Mass Assignment يُمنع بتحديد الحقول المسموحة وعدم تمرير كل المدخلات.' }
    ]
  },

  'relationships': {
    what: ['العلاقات تعرّف كيف ترتبط الجداول: One-to-One (مستخدم ↔ ملف شخصي)، One-to-Many (عميل ← طلبات)، Many-to-Many (منتجات ↔ وسوم عبر جدول وسيط Pivot).'],
    why: ['$customer->orders بدل كتابة JOIN، مع إمكانية الإنشاء عبر العلاقة والتحميل المسبق.'],
    problem: ['تكرار استعلامات الربط يدويًا ونسيان شروط المفتاح الأجنبي.'],
    internals: ['hasMany يفترض مفتاحًا أجنبيًا customer_id في جدول orders. belongsTo هو العكس. belongsToMany يفترض جدول pivot باسم مفرد مرتب أبجديًا (product_tag).', 'الوصول كخاصية $customer->orders ينفذ الاستعلام (Lazy) ويخزن النتيجة؛ الوصول كدالة $customer->orders() يعيد Query Builder لإضافة شروط.', 'Pivot: attach, detach, sync, syncWithoutDetaching، و withPivot لأعمدة إضافية، و withTimestamps.'],
    whereFits: 'دوال داخل Models.',
    realWorld: 'متجر: Customer hasMany Order، Order belongsTo Customer، Order belongsToMany Product مع الكمية والسعر في جدول order_product.',
    interactiveDiagram: 'eloquent-relations',
    diagram: `erDiagram
  CUSTOMERS ||--o{ ORDERS : places
  ORDERS ||--|{ ORDER_PRODUCT : contains
  PRODUCTS ||--o{ ORDER_PRODUCT : "appears in"
  USERS ||--|| PROFILES : has`,
    code: [{
      path: 'app/Models/Customer.php', lang: 'php', responsibility: 'One-to-Many',
      code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Relations\\HasMany;

class Customer extends Model
{
    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function paidOrders(): HasMany
    {
        return $this->hasMany(Order::class)->where('status', 'paid');
    }
}`,
      notes: [{ lines: '10-13', text: 'يفترض orders.customer_id.' }, { lines: '15-18', text: 'علاقة مقيدة بشرط — مفيدة للتحميل المسبق.' }]
    }, {
      path: 'app/Models/Order.php', lang: 'php', responsibility: 'belongsTo و belongsToMany مع Pivot',
      code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Relations\\BelongsTo;
use Illuminate\\Database\\Eloquent\\Relations\\BelongsToMany;

class Order extends Model
{
    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function products(): BelongsToMany
    {
        return $this->belongsToMany(Product::class)
            ->withPivot(['quantity', 'unit_price'])
            ->withTimestamps();
    }
}`,
      notes: [{ lines: '16-21', text: 'جدول order_product بأعمدة order_id, product_id, quantity, unit_price, timestamps.' }]
    }, {
      path: 'app/Services/PlaceOrder.php', lang: 'php', responsibility: 'الإنشاء عبر العلاقات',
      code: `<?php

namespace App\\Services;

use App\\Models\\Customer;
use App\\Models\\Order;
use App\\Models\\Product;
use Illuminate\\Support\\Str;

class PlaceOrder
{
    /** @param array<int,int> $items product_id => quantity */
    public function handle(Customer $customer, array $items): Order
    {
        $order = $customer->orders()->create(['reference' => Str::upper(Str::random(10))]);

        $products = Product::whereIn('id', array_keys($items))->get()->keyBy('id');

        $order->products()->attach(
            collect($items)->mapWithKeys(fn ($qty, $id) => [
                $id => ['quantity' => $qty, 'unit_price' => $products[$id]->price],
            ])->all()
        );

        return $order->load('products');
    }
}`,
      notes: [{ lines: '15', text: 'create عبر العلاقة يملأ customer_id تلقائيًا.' }, { lines: '17', text: 'استعلام واحد للمنتجات بدل استعلام لكل منتج.' }, { lines: '19-23', text: 'attach مع بيانات pivot لكل منتج. السعر من قاعدة البيانات لا من الطلب. (في الإنتاج: داخل DB::transaction مع التحقق من وجود كل منتج).' }]
    }],
    flow: ['$customer->orders()->create() ← INSERT INTO orders (customer_id...).', 'attach ← INSERT INTO order_product عدة صفوف.', '$order->products ← SELECT ... JOIN order_product.'],
    mistakes: [
      { wrong: '$customer->orders()->get() و $customer->orders في نفس الكود بلا وعي.', fix: 'الخاصية تُخزن مؤقتًا، الدالة تنفذ استعلامًا جديدًا دائمًا.' },
      { wrong: 'sync() عندما تقصد الإضافة.', fix: 'sync يحذف كل ما ليس في المصفوفة؛ استخدم attach أو syncWithoutDetaching.' }
    ],
    security: ['لا تثق بالأسعار من الواجهة؛ احفظ unit_price من المنتج وقت الطلب (لقطة تاريخية للسعر).'],
    performance: ['العلاقات المعروضة في قوائم تحتاج with() — انظر درس N+1.', 'أضف فهارس على المفاتيح الأجنبية وأعمدة pivot.'],
    exercise: { task: 'أضف علاقة Post belongsToMany Tag، واكتب كودًا يزامن الوسوم من مصفوفة معرّفات قادمة من النموذج بعد التحقق من وجودها.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ما اسم جدول pivot الافتراضي لعلاقة Product ↔ Tag؟', options: ['products_tags', 'product_tag', 'tag_product', 'product_tags'], answer: 1, explanation: 'مفردان مرتبان أبجديًا مفصولان بـ _.' },
      { id: 'q2', type: 'mcq', question: 'ماذا يفعل $order->products()->sync([1, 2])؟', options: ['يضيف 1 و 2 فقط', 'يجعل المنتجات المرتبطة بالضبط 1 و 2 ويحذف الباقي', 'يحذف 1 و 2', 'يحدّث الأسعار'], answer: 1, explanation: 'sync يحقق الحالة المطلوبة: إضافة الناقص وحذف الزائد.' }
    ]
  },

  'polymorphic': {
    what: ['العلاقة متعددة الأشكال (Polymorphic) تسمح لـ Model بالانتماء لأكثر من نوع Model عبر علاقة واحدة. مثال: التعليقات قد تكون على Post أو Video، وتُخزن في جدول comments واحد بعمودين: commentable_type و commentable_id.'],
    why: ['تجنب جداول مكررة (post_comments, video_comments) وكود مكرر.'],
    problem: ['جداول متشابهة لكل نوع، أو أعمدة post_id و video_id أغلبها فارغة.'],
    internals: ['morphTo() في الـ Model التابع، و morphMany/morphOne في المالكين. morphToMany للمتعدد (وسوم على أنواع مختلفة عبر taggables).', 'commentable_type يخزن اسم الكلاس افتراضيًا (App\\Models\\Post). الأفضل Relation::enforceMorphMap لتخزين اسم مختصر ثابت (post) حتى لا تنكسر البيانات عند نقل الكلاس.', 'لا توجد Foreign Key حقيقية على المستوى القاعدي — السلامة المرجعية مسؤولية التطبيق.'],
    whereFits: 'التعليقات، الصور، الوسوم، سجلات النشاط، المرفقات.',
    realWorld: 'نظام مستشفى: المرفقات (Attachments) تنتمي لزيارة أو فاتورة أو تحليل مختبر.',
    code: [{
      path: 'database/migrations/2025_03_01_000000_create_comments_table.php', lang: 'php', responsibility: 'أعمدة morphs',
      code: `Schema::create('comments', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained()->cascadeOnDelete();
    $table->morphs('commentable');
    $table->text('body');
    $table->timestamps();
});`,
      notes: [{ lines: '4', text: 'ينشئ commentable_type و commentable_id وفهرسًا مركبًا عليهما.' }]
    }, {
      path: 'app/Models/Comment.php', lang: 'php', responsibility: 'morphTo',
      code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Relations\\MorphTo;

class Comment extends Model
{
    protected $fillable = ['body', 'user_id'];

    public function commentable(): MorphTo
    {
        return $this->morphTo();
    }
}`
    }, {
      path: 'app/Models/Post.php', lang: 'php', responsibility: 'morphMany',
      code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Relations\\MorphMany;

class Post extends Model
{
    public function comments(): MorphMany
    {
        return $this->morphMany(Comment::class, 'commentable');
    }
}`
    }, {
      path: 'app/Providers/AppServiceProvider.php', lang: 'php', responsibility: 'Morph map ثابت',
      code: `use Illuminate\\Database\\Eloquent\\Relations\\Relation;

public function boot(): void
{
    Relation::enforceMorphMap([
        'post'  => \\App\\Models\\Post::class,
        'video' => \\App\\Models\\Video::class,
    ]);
}`,
      notes: [{ lines: '5-8', text: 'يخزن "post" بدل App\\Models\\Post ويرمي استثناء لأي Model غير مسجل.' }]
    }],
    flow: ['$post->comments()->create([...]) ← INSERT مع commentable_type = post و commentable_id = id.', '$comment->commentable ← يقرأ النوع ← يجلب Post أو Video.'],
    mistakes: [{ wrong: 'ترك أسماء الكلاسات الكاملة في قاعدة البيانات.', fix: 'enforceMorphMap من أول يوم.' }, { wrong: 'توقع حذف التعليقات تلقائيًا عند حذف المقال.', fix: 'لا يوجد cascade؛ احذفها في حدث deleting أو Observer.' }],
    security: ['تحقق من نوع الهدف عند إنشاء تعليق من مدخلات المستخدم (لا تقبل type عشوائيًا).'],
    performance: ['with(\'commentable\') يدعم أنواعًا مختلفة؛ واستخدم morphWith لتحميل علاقات متداخلة لكل نوع.'],
    exercise: { task: 'أنشئ علاقة Image polymorphic لـ Product و Category (morphOne للصورة الرئيسية).' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'ما فائدة Relation::enforceMorphMap؟', options: ['الأداء فقط', 'تخزين أسماء مختصرة ثابتة بدل أسماء الكلاسات ومنع الأنواع غير المسجلة', 'إنشاء مفاتيح أجنبية', 'التخزين المؤقت'], answer: 1, explanation: 'يحمي البيانات من الانكسار عند إعادة تسمية الكلاسات ويمنع أنواعًا غير متوقعة.' }]
  },

  'eager-loading': {
    what: ['مشكلة N+1: استعلام واحد لجلب N سجل، ثم استعلام إضافي لكل سجل عند الوصول لعلاقته = N+1 استعلام. التحميل المسبق (Eager Loading) بـ with() يجلب العلاقة لكل السجلات في استعلام واحد إضافي فقط.'],
    why: ['صفحة بـ 50 طلبًا تعرض اسم العميل = 51 استعلامًا بدل 2. على الإنتاج يتحول ذلك لثوانٍ من التأخير وضغط على قاعدة البيانات.'],
    problem: ['الكود يبدو بريئًا: @foreach ($orders as $o) {{ $o->customer->name }} — والاستعلامات مخفية.'],
    internals: ['with(\'customer\') ينفذ: SELECT * FROM orders ... ثم SELECT * FROM customers WHERE id IN (...)، ويربط النتائج في الذاكرة.', 'load() للتحميل المسبق بعد الجلب. withCount() لعدّ علاقة دون تحميلها. with([\'orders\' => fn ($q) => $q->latest()->limit(5)]) لتقييد التحميل.', 'Model::preventLazyLoading() يرمي استثناء عند أي تحميل كسول — فعّله خارج الإنتاج.'],
    whereFits: 'كل استعلام قائمة تعرض علاقات.',
    realWorld: 'قائمة طلبات تعرض العميل وعدد المنتجات والموظف المسؤول.',
    code: [{
      path: 'app/Http/Controllers/OrderController.php', lang: 'php', responsibility: 'قبل وبعد',
      code: `<?php

// ❌ N+1: 1 query for orders + 1 per order for customer + 1 per order for products
$orders = Order::latest()->paginate(50);

// ✅ 3 queries total, regardless of page size
$orders = Order::query()
    ->with(['customer:id,name', 'assignee:id,name'])
    ->withCount('products')
    ->latest()
    ->paginate(50);`,
      notes: [{ lines: '4', text: 'لا مشكلة هنا بعد؛ تظهر في القالب عند $order->customer.' }, { lines: '8', text: 'اختيار أعمدة محددة — يجب تضمين المفتاح id.' }, { lines: '9', text: 'products_count دون تحميل المنتجات نفسها.' }]
    }, {
      path: 'app/Providers/AppServiceProvider.php', lang: 'php', responsibility: 'كشف المشكلة مبكرًا',
      code: `use Illuminate\\Database\\Eloquent\\Model;

public function boot(): void
{
    Model::preventLazyLoading(! app()->isProduction());
}`
    }],
    flow: ['بدون with: SELECT orders (1) + SELECT customers WHERE id = ? (×50).', 'مع with: SELECT orders + SELECT customers WHERE id IN (50 ids) + SELECT count للمنتجات.'],
    expected: 'في Laravel Debugbar: عدد الاستعلامات ينخفض من 101 إلى 3.',
    mistakes: [
      { wrong: "with('customer:name') بدون id.", fix: 'Eloquent يحتاج المفتاح لربط النتائج: customer:id,name.' },
      { wrong: 'with لعلاقات لا تُعرض.', fix: 'حمّل فقط ما تستخدمه.' }
    ],
    security: ['لا تحمّل علاقات حساسة (مثل password_resets) للعرض في API Resources.'],
    performance: ['أكبر مكسب أداء في معظم تطبيقات Laravel.', 'withCount و withSum بدل تحميل علاقات كاملة للأرقام فقط.'],
    exercise: { task: 'في صفحة المقالات، اعرض اسم الكاتب وعدد التعليقات وآخر 3 وسوم بأقل عدد استعلامات.', challenge: 'fix-n-plus-one' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'كم استعلامًا ينفذ Order::with(\'customer\')->get() لـ 200 طلب؟', options: ['1', '2', '201', '200'], answer: 1, explanation: 'واحد للطلبات وواحد للعملاء بـ WHERE id IN (...).' },
      { id: 'q2', type: 'mcq', question: 'كيف تعرض عدد التعليقات دون تحميلها؟', options: ["with('comments')", "withCount('comments')", "load('comments')", 'count() داخل الحلقة'], answer: 1, explanation: 'withCount يضيف عمود comments_count عبر استعلام فرعي.' }
    ]
  },

  'casts-accessors': {
    what: ['Casts تحوّل قيم الأعمدة تلقائيًا عند القراءة والكتابة (JSON ← array، tinyint ← bool، نص ← Enum، تاريخ ← Carbon). Accessors و Mutators دوال تغيّر قيمة الخاصية عند القراءة (get) أو الكتابة (set).'],
    why: ['لتعمل مع أنواع PHP صحيحة بدل نصوص وأرقام خام، ولتوحيد التنسيق (أسماء بحروف صحيحة، بريد صغير الأحرف).'],
    problem: ['json_decode و (bool) و Carbon::parse متناثرة في كل مكان.'],
    internals: ['casts() تعيد مصفوفة: \'meta\' => \'array\'، \'status\' => OrderStatus::class (Backed Enum)، \'secret\' => \'encrypted\'.', 'Accessor/Mutator بأسلوب Laravel 9+: دالة بنفس اسم الخاصية (camelCase) تعيد Attribute::make(get:, set:). خاصيات محسوبة تُضاف للـ JSON عبر $appends.'],
    whereFits: 'داخل Models.',
    realWorld: 'حالة الطلب كـ Enum بأسماء عربية، وسعر يُعرض منسقًا، ورقم هاتف يُنظف قبل الحفظ.',
    code: [{
      path: 'app/Enums/OrderStatus.php', lang: 'php', responsibility: 'Backed Enum',
      code: `<?php

namespace App\\Enums;

enum OrderStatus: string
{
    case Pending = 'pending';
    case Paid = 'paid';
    case Shipped = 'shipped';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Pending => 'قيد الانتظار',
            self::Paid => 'مدفوع',
            self::Shipped => 'تم الشحن',
            self::Cancelled => 'ملغي',
        };
    }
}`
    }, {
      path: 'app/Models/Order.php', lang: 'php', responsibility: 'Casts و Accessor و Mutator',
      code: `<?php

namespace App\\Models;

use App\\Enums\\OrderStatus;
use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class Order extends Model
{
    protected function casts(): array
    {
        return [
            'status' => OrderStatus::class,
            'meta' => 'array',
            'paid_at' => 'datetime',
            'is_gift' => 'boolean',
        ];
    }

    protected function contactPhone(): Attribute
    {
        return Attribute::make(
            get: fn (?string $value) => $value,
            set: fn (?string $value) => $value ? preg_replace('/\\D+/', '', $value) : null,
        );
    }

    protected function formattedTotal(): Attribute
    {
        return Attribute::get(fn () => number_format((float) $this->total, 2) . ' ' . ($this->currency ?? 'EGP'));
    }
}`,
      notes: [{ lines: '14', text: '$order->status يعيد OrderStatus::Paid بدل النص "paid".' }, { lines: '21-27', text: 'Mutator: يحذف كل ما ليس رقمًا قبل الحفظ في contact_phone.' }, { lines: '29-32', text: 'Accessor محسوب: $order->formatted_total.' }]
    }],
    flow: ['$order->status = OrderStatus::Paid ← الحفظ كـ "paid".', 'القراءة: "paid" ← OrderStatus::Paid ← $order->status->label() = "مدفوع".'],
    mistakes: [{ wrong: 'حفظ $order->status = \'PAID\' (قيمة غير موجودة في Enum).', fix: 'استخدم حالات Enum؛ القيمة غير الصالحة ترمي ValueError.' }, { wrong: 'Accessor ينفذ استعلامًا.', fix: 'Accessors تُستدعى كثيرًا (في الحلقات وعند toArray)؛ اجعلها خفيفة.' }],
    security: ["'encrypted' cast يشفر القيمة في قاعدة البيانات بمفتاح APP_KEY — مفيد للبيانات الحساسة (لكن لا يمكن البحث فيها)."],
    performance: ['Casts رخيصة؛ Accessors المحسوبة المضافة لـ $appends تُحسب لكل سجل عند التحويل لـ JSON.'],
    exercise: { task: 'أنشئ Enum لحالة المنتج (draft, active, archived) مع label() و color()، واستخدمه كـ cast.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'كيف تعرّف casts في Laravel 11/12؟', options: ['protected $casts فقط', 'protected function casts(): array (والخاصية $casts ما زالت مدعومة)', 'في Migration', 'في config/database.php'], answer: 1, explanation: 'Laravel 11 قدّم casts() كدالة تسمح باستخدام تعبيرات، مع بقاء $casts مدعومة.' }]
  },

  'scopes': {
    what: ['نطاقات الاستعلام (Query Scopes) تغلّف شروطًا متكررة بأسماء واضحة. Local Scope يُستدعى صراحة (Product::active()). Global Scope يُطبق تلقائيًا على كل استعلامات الـ Model (مثل SoftDeletes).'],
    why: ['where(\'is_active\', true)->where(\'stock\', \'>\', 0) مكررة في 15 مكانًا؛ تغيير التعريف يعني 15 تعديلًا.'],
    problem: ['تعريف "منتج متاح" يتغير (إضافة published_at) وينسى أحد الأماكن.'],
    internals: ['Local scope: دالة scopeActive(Builder $query) تُستدعى كـ active(). في إصدارات Laravel 12 الحديثة يمكن أيضًا وسم دالة protected بالخاصية #[Scope].', 'Global scope: كلاس يطبق Scope مع apply()، ويسجّل عبر #[ScopedBy] أو booted(). يمكن تجاوزه بـ withoutGlobalScope().'],
    whereFits: 'داخل Models أو app/Models/Scopes.',
    realWorld: 'نظام متعدد الشركات: Global Scope يقيّد كل الاستعلامات بـ company_id للمستخدم الحالي.',
    code: [{
      path: 'app/Models/Product.php', lang: 'php', responsibility: 'Local scopes',
      code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Builder;
use Illuminate\\Database\\Eloquent\\Model;

class Product extends Model
{
    public function scopeAvailable(Builder $query): void
    {
        $query->where('is_active', true)->where('stock', '>', 0);
    }

    public function scopePriceBetween(Builder $query, ?float $min, ?float $max): void
    {
        $query->when($min !== null, fn ($q) => $q->where('price', '>=', $min))
              ->when($max !== null, fn ($q) => $q->where('price', '<=', $max));
    }
}

// usage:
// Product::available()->priceBetween(50, 200)->paginate();`,
      notes: [{ lines: '10-13', text: 'تعريف مركزي لـ "متاح".' }, { lines: '15-19', text: 'Scope بمعاملات، والشروط تُطبق فقط إن وُجدت القيم.' }]
    }, {
      path: 'app/Models/Scopes/CompanyScope.php', lang: 'php', responsibility: 'Global scope',
      code: `<?php

namespace App\\Models\\Scopes;

use Illuminate\\Database\\Eloquent\\Builder;
use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Scope;

class CompanyScope implements Scope
{
    public function apply(Builder $builder, Model $model): void
    {
        if ($companyId = auth()->user()?->company_id) {
            $builder->where($model->qualifyColumn('company_id'), $companyId);
        }
    }
}

// app/Models/Invoice.php
// #[ScopedBy([CompanyScope::class])]
// class Invoice extends Model { ... }`,
      notes: [{ lines: '13-15', text: 'qualifyColumn يضيف اسم الجدول (invoices.company_id) لتجنب الغموض في JOIN.' }, { lines: '19-21', text: 'التسجيل بالخاصية ScopedBy (Laravel 10.x+).' }]
    }],
    flow: ['Product::available() ← Builder يستدعي scopeAvailable ← يضيف الشروط.', 'Invoice::all() ← CompanyScope يضيف WHERE invoices.company_id = ? تلقائيًا.'],
    mistakes: [{ wrong: 'الاعتماد على Global Scope للأمان في Jobs و Console.', fix: 'لا يوجد مستخدم مصادق هناك؛ مرّر الشركة صراحة.' }, { wrong: 'orWhere داخل scope بدون تجميع.', fix: 'لفّ الشروط في where(fn ...).' }],
    security: ['Global Scope مفيد للعزل بين المستأجرين لكنه ليس بديلًا عن Policies.'],
    performance: ['أضف فهرسًا للأعمدة المستخدمة في Scopes الشائعة (is_active, stock).'],
    exercise: { task: 'أنشئ scopeSearch(Builder $q, ?string $term) يبحث في الاسم والـ SKU مع تجميع OR صحيح.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'كيف تستدعي scopePublished؟', options: ['Post::scopePublished()', 'Post::published()', 'Post::scope(\'published\')', 'Post::wherePublished()'], answer: 1, explanation: 'Laravel يحذف البادئة scope ويحوّل الاسم لـ camelCase.' }]
  },

  'transactions': {
    what: ['المعاملة (Transaction) مجموعة عمليات قاعدة بيانات تُنفذ كوحدة واحدة: إما تنجح كلها (Commit) أو تُلغى كلها (Rollback). DB::transaction(fn) تبدأ المعاملة، وتلتزم عند انتهاء الدالة، وتتراجع تلقائيًا عند أي استثناء.'],
    why: ['تحويل مالي: خصم من حساب وإضافة لآخر. فشل الخطوة الثانية دون معاملة = اختفاء المال.'],
    problem: ['طلب أُنشئ، ثم فشل خصم المخزون، فبقي طلب بدون مخزون محجوز.'],
    internals: ['DB::transaction($callback, $attempts) يعيد المحاولة عند Deadlock بعدد attempts.', 'lockForUpdate() يقفل الصفوف المقروءة حتى نهاية المعاملة (SELECT ... FOR UPDATE) لمنع تعديلها من معاملة أخرى.', 'الأحداث والـ Jobs المرسلة داخل المعاملة قد تُنفذ قبل الالتزام! استخدم afterCommit أو ShouldDispatchAfterCommit أو DB::afterCommit().'],
    whereFits: 'في Services/Actions التي تنفذ عمليات متعددة مترابطة.',
    realWorld: 'إتمام طلب: إنشاء الطلب + خصم المخزون + تسجيل الدفعة.',
    interactiveDiagram: 'db-transaction',
    code: [{
      path: 'app/Actions/Orders/CheckoutAction.php', lang: 'php', responsibility: 'معاملة مع قفل المخزون',
      code: `<?php

namespace App\\Actions\\Orders;

use App\\Exceptions\\OutOfStockException;
use App\\Jobs\\SendOrderConfirmation;
use App\\Models\\Order;
use App\\Models\\Product;
use App\\Models\\User;
use Illuminate\\Support\\Facades\\DB;

class CheckoutAction
{
    /** @param array<int,int> $items product_id => qty */
    public function handle(User $user, array $items): Order
    {
        return DB::transaction(function () use ($user, $items) {
            $products = Product::whereIn('id', array_keys($items))
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $order = $user->orders()->create(); // status defaults to 'pending' in the migration
            $total = 0;

            foreach ($items as $id => $qty) {
                $product = $products->get($id) ?? throw new OutOfStockException($id);
                if ($product->stock < $qty) {
                    throw new OutOfStockException($id);
                }
                $product->decrement('stock', $qty);
                $order->items()->create(['product_id' => $id, 'quantity' => $qty, 'unit_price' => $product->price]);
                $total += $product->price * $qty;
            }

            $order->total = $total; // not mass-assignable on purpose
            $order->save();

            SendOrderConfirmation::dispatch($order)->afterCommit();

            return $order;
        }, attempts: 3);
    }
}`,
      notes: [
        { lines: '17', text: 'بداية المعاملة. أي استثناء داخلها = Rollback كامل.' },
        { lines: '18-21', text: 'قفل صفوف المنتجات: مستخدم آخر يشتري نفس المنتج سينتظر حتى ننتهي، فلا يحدث بيع زائد.' },
        { lines: '28-30', text: 'رمي استثناء يلغي إنشاء الطلب وأي خصم سابق.' },
        { lines: '39', text: 'Job الإيميل يُرسل للطابور فقط بعد الالتزام — وإلا قد يعمل قبل وجود الطلب فعليًا.' },
        { lines: '42', text: 'إعادة المحاولة حتى 3 مرات عند Deadlock.' }
      ]
    }],
    flow: ['BEGIN ← SELECT ... FOR UPDATE ← INSERT order ← UPDATE stock ×N ← INSERT items ← UPDATE total ← COMMIT ← إرسال Job للطابور.', 'عند استثناء: ROLLBACK ولا يُرسل الـ Job.'],
    mistakes: [
      { wrong: 'استدعاء API خارجي (دفع) داخل المعاملة.', fix: 'لا يمكن التراجع عن طلب HTTP؛ والأقفال تبقى أثناء الانتظار. نفّذه قبل/بعد مع حالات واضحة.' },
      { wrong: 'dispatch داخل المعاملة دون afterCommit.', fix: 'استخدم afterCommit() أو after_commit => true في config/queue.php.' }
    ],
    security: ['المعاملات + الأقفال تمنع Race Conditions التي يستغلها المهاجمون (شراء نفس القسيمة مرتين).'],
    performance: ['اجعل المعاملات قصيرة: الأقفال تمنع الآخرين.', 'اقفل الصفوف بترتيب ثابت (مثل حسب id) لتقليل Deadlocks.'],
    exercise: { task: 'اكتب TransferFunds(Account $from, Account $to, int $amount) بمعاملة، وقفل الحسابين بترتيب المعرّف، ورفض الرصيد غير الكافي.', challenge: 'transaction-transfer' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ماذا يفعل lockForUpdate()؟', options: ['يحذف الصفوف', 'يمنع المعاملات الأخرى من تعديل الصفوف المقروءة حتى نهاية المعاملة الحالية', 'يسرّع الاستعلام', 'يقفل الجدول للأبد'], answer: 1, explanation: 'SELECT ... FOR UPDATE يحجز الصفوف لمنع Race Condition.' },
      { id: 'q2', type: 'scenario', question: 'Job إرسال فاتورة يعمل أحيانًا ويقول "Order not found". السبب الأرجح؟', options: ['خطأ في البريد', 'أُرسل الـ Job داخل معاملة قبل الالتزام فقرأه العامل قبل وجود الطلب', 'Redis معطل', 'الفهرس'], answer: 1, explanation: 'العامل قد يبدأ قبل COMMIT. الحل afterCommit.' }
    ]
  }
}
