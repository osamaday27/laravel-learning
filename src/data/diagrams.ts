export interface DiagramNode { id: string; label: string; sub?: string; x: number; y: number; desc: string; code?: string }
export interface Diagram {
  id: string; title: string; en: string; description: string; lesson?: string
  nodes: DiagramNode[]; edges: [string, string][]; steps: { node: string; text: string }[]
}

export const diagrams: Diagram[] = [
  {
    id: 'request-lifecycle', title: 'دورة حياة الطلب', en: 'Laravel Request Lifecycle', lesson: 'what-is-laravel',
    description: 'من لحظة وصول الطلب إلى public/index.php حتى إرسال الاستجابة.',
    nodes: [
      { id: 'browser', label: 'Browser', x: 0, y: 1, desc: 'المتصفح يرسل GET /orders/5 إلى خادم الويب (Nginx/Apache) الذي يوجّه كل الطلبات إلى public/index.php.' },
      { id: 'index', label: 'public/index.php', x: 1, y: 0, desc: 'يحمّل Composer autoloader ثم ينشئ التطبيق من bootstrap/app.php ويمرر الطلب لـ HTTP Kernel.', code: "require __DIR__.'/../vendor/autoload.php';\n$app = require_once __DIR__.'/../bootstrap/app.php';\n$app->handleRequest(Request::capture());" },
      { id: 'providers', label: 'Service Providers', x: 2, y: 0, desc: 'register() لكل المزودين ثم boot(). هنا تُسجل الخدمات في الحاوية والـ Gates والأحداث.' },
      { id: 'mw', label: 'Global Middleware', x: 3, y: 0, desc: 'وسائط عامة ثم مجموعة web: الكوكيز المشفرة، الجلسة، مشاركة الأخطاء، CSRF.' },
      { id: 'router', label: 'Router', x: 4, y: 1, desc: 'يطابق المسار والطريقة، يحل Route Model Binding، ويطبق Middleware المسار (auth, can).' },
      { id: 'controller', label: 'Controller', x: 3, y: 2, desc: 'يُنشأ عبر الحاوية بالاعتماديات، ينفذ الدالة ويستخدم Models و Services.' },
      { id: 'response', label: 'Response', x: 1, y: 2, desc: 'View أو JSON أو Redirect يعود عبر الـ Middleware بالترتيب العكسي، ثم يُرسل للمتصفح ويُنفذ terminate().' },
    ],
    edges: [['browser', 'index'], ['index', 'providers'], ['providers', 'mw'], ['mw', 'router'], ['router', 'controller'], ['controller', 'response'], ['response', 'browser']],
    steps: [
      { node: 'browser', text: 'وصول الطلب للخادم.' }, { node: 'index', text: 'نقطة الدخول الوحيدة.' }, { node: 'providers', text: 'إقلاع التطبيق وتسجيل الخدمات.' },
      { node: 'mw', text: 'المرور عبر الوسائط العامة.' }, { node: 'router', text: 'المطابقة وربط النماذج ووسائط المسار.' },
      { node: 'controller', text: 'تنفيذ منطق الطلب.' }, { node: 'response', text: 'بناء الاستجابة وعودتها عبر الوسائط.' }, { node: 'browser', text: 'المتصفح يعرض النتيجة.' },
    ]
  },
  {
    id: 'mvc-flow', title: 'من المسار إلى العرض', en: 'Route → Controller → Model → View', lesson: 'controllers',
    description: 'كيف تتعاون طبقات MVC في طلب واحد.',
    nodes: [
      { id: 'route', label: 'Route', sub: 'routes/web.php', x: 0, y: 1, desc: "Route::get('/products/{product}', [ProductController::class, 'show']) يربط الرابط بالدالة." },
      { id: 'ctrl', label: 'Controller', sub: 'ProductController@show', x: 1, y: 1, desc: 'يستقبل Product من الربط التلقائي، ويحمّل العلاقات المطلوبة.' },
      { id: 'model', label: 'Model', sub: 'Product', x: 2, y: 0, desc: 'Eloquent يترجم الطلب إلى SQL مع Bindings ويعيد كائنات.' },
      { id: 'db', label: 'Database', x: 3, y: 0, desc: 'SELECT * FROM products WHERE id = ? LIMIT 1' },
      { id: 'view', label: 'View', sub: 'products/show.blade.php', x: 2, y: 2, desc: 'Blade يعرض البيانات مع تهريب XSS عبر {{ }}.' },
      { id: 'html', label: 'HTML Response', x: 3, y: 2, desc: 'نص HTML يُرسل للمتصفح بحالة 200.' },
    ],
    edges: [['route', 'ctrl'], ['ctrl', 'model'], ['model', 'db'], ['db', 'model'], ['ctrl', 'view'], ['view', 'html']],
    steps: [{ node: 'route', text: 'مطابقة الرابط.' }, { node: 'ctrl', text: 'استدعاء الدالة.' }, { node: 'model', text: 'جلب المنتج.' }, { node: 'db', text: 'تنفيذ الاستعلام.' }, { node: 'ctrl', text: 'تجهيز البيانات.' }, { node: 'view', text: 'رسم القالب.' }, { node: 'html', text: 'إرسال الصفحة.' }]
  },
  {
    id: 'container-resolution', title: 'حل الاعتماديات في الحاوية', en: 'Service Container Resolution', lesson: 'service-container',
    description: 'كيف تنشئ الحاوية Controller يعتمد على Service يعتمد على واجهة.',
    nodes: [
      { id: 'req', label: 'make(OrderController)', x: 0, y: 1, desc: 'الـ Router يطلب من الحاوية إنشاء الـ Controller.' },
      { id: 'reflect', label: 'Reflection', x: 1, y: 0, desc: 'الحاوية تقرأ معاملات __construct: CheckoutService $checkout.' },
      { id: 'svc', label: 'CheckoutService', x: 2, y: 0, desc: 'كلاس عادي — تحله الحاوية تلقائيًا (Autowiring) وتقرأ اعتمادياته: PaymentGateway.' },
      { id: 'iface', label: 'PaymentGateway', sub: 'interface', x: 3, y: 1, desc: 'واجهة لا يمكن إنشاؤها؛ تبحث الحاوية عن ربط bind/singleton.' },
      { id: 'binding', label: 'Binding', sub: 'AppServiceProvider', x: 3, y: 2, desc: '$this->app->singleton(PaymentGateway::class, fn () => new StripeGateway(...))' },
      { id: 'impl', label: 'StripeGateway', x: 2, y: 2, desc: 'التنفيذ الفعلي يُنشأ (أو يُعاد إن كان singleton).' },
      { id: 'done', label: 'OrderController ready', x: 0, y: 2, desc: 'تُحقن الكائنات من الداخل للخارج ويعود الـ Controller جاهزًا.' },
    ],
    edges: [['req', 'reflect'], ['reflect', 'svc'], ['svc', 'iface'], ['iface', 'binding'], ['binding', 'impl'], ['impl', 'done']],
    steps: [{ node: 'req', text: 'طلب إنشاء.' }, { node: 'reflect', text: 'قراءة الـ constructor.' }, { node: 'svc', text: 'حل الخدمة تلقائيًا.' }, { node: 'iface', text: 'واجهة: تحتاج ربطًا.' }, { node: 'binding', text: 'إيجاد الربط.' }, { node: 'impl', text: 'إنشاء التنفيذ.' }, { node: 'done', text: 'الحقن والإرجاع.' }]
  },
  {
    id: 'middleware-pipeline', title: 'خط أنابيب الوسائط', en: 'Middleware Pipeline', lesson: 'middleware',
    description: 'كل Middleware يغلف التالي: يدخل الطلب طبقة طبقة ثم تعود الاستجابة بالعكس.',
    nodes: [
      { id: 'in', label: 'Request', x: 0, y: 1, desc: 'الطلب الوارد.' },
      { id: 'session', label: 'StartSession', x: 1, y: 0, desc: 'يبدأ الجلسة من الكوكي.' },
      { id: 'csrf', label: 'ValidateCsrfToken', x: 2, y: 0, desc: 'يرفض POST بدون رمز صحيح (419).' },
      { id: 'auth', label: 'auth', x: 3, y: 0, desc: 'غير مسجل؟ ← Redirect لـ /login دون استدعاء $next.' },
      { id: 'active', label: 'active (custom)', x: 4, y: 1, desc: 'Middleware مخصص: حساب موقوف ← خروج.' },
      { id: 'ctrl', label: 'Controller', x: 3, y: 2, desc: 'يصل الطلب هنا فقط إذا مر من كل الطبقات.' },
      { id: 'out', label: 'Response', x: 1, y: 2, desc: 'تعود الاستجابة عبر الطبقات (مثلًا لإضافة رؤوس أو حفظ الجلسة).' },
    ],
    edges: [['in', 'session'], ['session', 'csrf'], ['csrf', 'auth'], ['auth', 'active'], ['active', 'ctrl'], ['ctrl', 'out']],
    steps: [{ node: 'in', text: 'دخول.' }, { node: 'session', text: 'الجلسة.' }, { node: 'csrf', text: 'حماية CSRF.' }, { node: 'auth', text: 'المصادقة.' }, { node: 'active', text: 'فحص مخصص.' }, { node: 'ctrl', text: 'المعالجة.' }, { node: 'out', text: 'العودة.' }]
  },
  {
    id: 'eloquent-relations', title: 'علاقات Eloquent', en: 'Eloquent Relationships', lesson: 'relationships',
    description: 'متجر: عميل لديه طلبات، والطلب يحتوي منتجات عبر جدول وسيط.',
    nodes: [
      { id: 'customer', label: 'Customer', x: 0, y: 1, desc: 'hasMany(Order::class) — $customer->orders' },
      { id: 'order', label: 'Order', x: 1, y: 1, desc: 'belongsTo(Customer) و belongsToMany(Product)->withPivot(\'quantity\', \'unit_price\')' },
      { id: 'pivot', label: 'order_product', sub: 'pivot', x: 2, y: 0, desc: 'order_id, product_id, quantity, unit_price — يُدار بـ attach/sync.' },
      { id: 'product', label: 'Product', x: 3, y: 1, desc: 'belongsToMany(Order) و belongsTo(Category)' },
      { id: 'comment', label: 'Comment', sub: 'morphTo', x: 2, y: 2, desc: 'polymorphic: commentable_type + commentable_id على Product أو Post.' },
      { id: 'category', label: 'Category', x: 4, y: 1, desc: 'hasMany(Product)' },
    ],
    edges: [['customer', 'order'], ['order', 'pivot'], ['pivot', 'product'], ['product', 'category'], ['product', 'comment']],
    steps: [{ node: 'customer', text: 'One-to-Many.' }, { node: 'order', text: 'belongsTo + belongsToMany.' }, { node: 'pivot', text: 'جدول وسيط.' }, { node: 'product', text: 'الطرف الآخر.' }, { node: 'category', text: 'belongsTo.' }, { node: 'comment', text: 'Polymorphic.' }]
  },
  {
    id: 'db-transaction', title: 'معاملة قاعدة البيانات', en: 'Database Transactions', lesson: 'transactions',
    description: 'Checkout: إما كل العمليات أو لا شيء.',
    nodes: [
      { id: 'begin', label: 'BEGIN', x: 0, y: 1, desc: 'DB::transaction(function () { ... }) تبدأ المعاملة.' },
      { id: 'lock', label: 'SELECT … FOR UPDATE', x: 1, y: 0, desc: 'lockForUpdate يقفل صفوف المنتجات حتى النهاية.' },
      { id: 'order', label: 'INSERT order', x: 2, y: 0, desc: 'إنشاء الطلب.' },
      { id: 'stock', label: 'UPDATE stock', x: 3, y: 0, desc: 'خصم المخزون لكل منتج. إن نقص ← استثناء.' },
      { id: 'commit', label: 'COMMIT', x: 4, y: 1, desc: 'نجاح الدالة ← الالتزام وتحرير الأقفال.' },
      { id: 'rollback', label: 'ROLLBACK', x: 2, y: 2, desc: 'أي استثناء ← التراجع عن كل ما سبق.' },
      { id: 'after', label: 'afterCommit jobs', x: 4, y: 2, desc: 'Jobs و Events بـ afterCommit تُرسل الآن فقط.' },
    ],
    edges: [['begin', 'lock'], ['lock', 'order'], ['order', 'stock'], ['stock', 'commit'], ['stock', 'rollback'], ['commit', 'after']],
    steps: [{ node: 'begin', text: 'بداية.' }, { node: 'lock', text: 'قفل.' }, { node: 'order', text: 'إنشاء.' }, { node: 'stock', text: 'خصم.' }, { node: 'commit', text: 'التزام.' }, { node: 'after', text: 'إرسال المهام.' }]
  },
  {
    id: 'livewire-lifecycle', title: 'دورة طلب Livewire', en: 'Livewire Request Lifecycle', lesson: 'lw-what-is',
    description: 'ماذا يحدث عند الضغط على wire:click="save".',
    nodes: [
      { id: 'click', label: 'wire:click="save"', x: 0, y: 1, desc: 'Livewire JS يلتقط الحدث ويجمع التحديثات المؤجلة (wire:model).' },
      { id: 'post', label: 'POST /livewire/update', x: 1, y: 0, desc: 'يرسل: snapshot (الحالة + checksum) + updates + calls.' },
      { id: 'hydrate', label: 'Hydrate', x: 2, y: 0, desc: 'التحقق من checksum، إعادة بناء الكلاس، boot() و hydrate().' },
      { id: 'update', label: 'Apply updates', x: 3, y: 0, desc: 'updating{Prop} ← تعيين القيم ← updated{Prop}. الخصائص Locked ترفض التغيير.' },
      { id: 'action', label: 'save()', x: 4, y: 1, desc: 'تنفيذ الفعل: authorize ← validate ← حفظ ← dispatch أحداث.' },
      { id: 'render', label: 'render + Dehydrate', x: 3, y: 2, desc: 'رسم Blade، ثم لقطة جديدة موقعة.' },
      { id: 'morph', label: 'DOM Morph', x: 1, y: 2, desc: 'المتصفح يدمج الفروقات فقط ويطلق الأحداث المرسلة.' },
    ],
    edges: [['click', 'post'], ['post', 'hydrate'], ['hydrate', 'update'], ['update', 'action'], ['action', 'render'], ['render', 'morph']],
    steps: [{ node: 'click', text: 'تفاعل.' }, { node: 'post', text: 'طلب.' }, { node: 'hydrate', text: 'إعادة البناء.' }, { node: 'update', text: 'التحديثات.' }, { node: 'action', text: 'الفعل.' }, { node: 'render', text: 'الرسم.' }, { node: 'morph', text: 'الدمج.' }]
  },
  {
    id: 'queue-processing', title: 'معالجة الطوابير', en: 'Queue Processing', lesson: 'jobs-workers',
    description: 'من dispatch إلى نجاح أو فشل نهائي.',
    nodes: [
      { id: 'dispatch', label: 'dispatch()', x: 0, y: 1, desc: 'GenerateInvoicePdf::dispatch($invoice) يسلسل الـ Job (معرّف Model فقط).' },
      { id: 'queue', label: 'Queue (Redis/DB)', x: 1, y: 0, desc: 'الـ Job ينتظر في الطابور.' },
      { id: 'worker', label: 'queue:work', x: 2, y: 0, desc: 'العامل يسحب Job ويعيد جلب الـ Model.' },
      { id: 'handle', label: 'handle()', x: 3, y: 1, desc: 'التنفيذ. نجاح ← حذف من الطابور.' },
      { id: 'retry', label: 'Retry + backoff', x: 2, y: 2, desc: 'فشل ← انتظار backoff ← إعادة (حتى $tries).' },
      { id: 'failed', label: 'failed_jobs', x: 4, y: 2, desc: 'بعد استنفاد المحاولات: تسجيل + failed().' },
      { id: 'done', label: 'Done', x: 4, y: 0, desc: 'اكتمل.' },
    ],
    edges: [['dispatch', 'queue'], ['queue', 'worker'], ['worker', 'handle'], ['handle', 'done'], ['handle', 'retry'], ['retry', 'queue'], ['handle', 'failed']],
    steps: [{ node: 'dispatch', text: 'إرسال.' }, { node: 'queue', text: 'انتظار.' }, { node: 'worker', text: 'سحب.' }, { node: 'handle', text: 'تنفيذ — فشل.' }, { node: 'retry', text: 'إعادة محاولة.' }, { node: 'queue', text: 'عودة للطابور.' }, { node: 'handle', text: 'تنفيذ — نجاح.' }, { node: 'done', text: 'اكتمل.' }]
  },
  {
    id: 'events-listeners', title: 'الأحداث والمستمعون', en: 'Events & Listeners', lesson: 'events-listeners',
    description: 'حدث واحد، آثار جانبية متعددة منفصلة.',
    nodes: [
      { id: 'action', label: 'PlaceOrder', x: 0, y: 1, desc: 'العملية الأساسية تنتهي وتطلق OrderPlaced.' },
      { id: 'event', label: 'OrderPlaced', sub: 'AfterCommit', x: 1, y: 1, desc: 'ShouldDispatchAfterCommit: ينتظر التزام المعاملة.' },
      { id: 'l1', label: 'SendConfirmation', sub: 'ShouldQueue', x: 3, y: 0, desc: 'في الطابور: بريد للعميل.' },
      { id: 'l2', label: 'NotifyAdmins', sub: 'ShouldQueue', x: 3, y: 1, desc: 'إشعار database للمسؤولين.' },
      { id: 'l3', label: 'LogActivity', x: 3, y: 2, desc: 'متزامن: سجل نشاط.' },
    ],
    edges: [['action', 'event'], ['event', 'l1'], ['event', 'l2'], ['event', 'l3']],
    steps: [{ node: 'action', text: 'العملية.' }, { node: 'event', text: 'إطلاق الحدث.' }, { node: 'l1', text: 'مستمع 1.' }, { node: 'l2', text: 'مستمع 2.' }, { node: 'l3', text: 'مستمع 3.' }]
  },
  {
    id: 'api-auth', title: 'مصادقة الـ API بـ Sanctum', en: 'API Authentication', lesson: 'sanctum',
    description: 'إصدار الرمز ثم استخدامه في الطلبات.',
    nodes: [
      { id: 'app', label: 'Mobile App', x: 0, y: 1, desc: 'يرسل البريد وكلمة المرور واسم الجهاز.' },
      { id: 'login', label: 'POST /api/tokens', x: 1, y: 0, desc: 'throttle ← validate ← Hash::check.' },
      { id: 'token', label: 'createToken()', x: 2, y: 0, desc: 'تخزين تجزئة SHA-256 مع القدرات والانتهاء، وإعادة النص مرة واحدة.' },
      { id: 'req', label: 'Authorization: Bearer', x: 3, y: 1, desc: 'كل طلب لاحق يحمل الرمز.' },
      { id: 'guard', label: 'auth:sanctum', x: 2, y: 2, desc: 'يبحث عن التجزئة، يتحقق من الانتهاء، يضبط $request->user().' },
      { id: 'abilities', label: 'abilities / Policy', x: 1, y: 2, desc: 'tokenCan للقدرة + Policy للسجل.' },
    ],
    edges: [['app', 'login'], ['login', 'token'], ['token', 'req'], ['req', 'guard'], ['guard', 'abilities']],
    steps: [{ node: 'app', text: 'بيانات الدخول.' }, { node: 'login', text: 'التحقق.' }, { node: 'token', text: 'إصدار الرمز.' }, { node: 'req', text: 'طلب محمي.' }, { node: 'guard', text: 'المصادقة.' }, { node: 'abilities', text: 'التفويض.' }]
  },
]

export const diagramById = Object.fromEntries(diagrams.map(d => [d.id, d])) as Record<string, Diagram>
