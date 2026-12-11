import type { LessonContent } from '@/types'

export const fundamentals: Record<string, LessonContent> = {
  'what-is-laravel': {
    what: ['Laravel إطار عمل PHP مفتوح المصدر لبناء تطبيقات الويب والـ APIs، يقدم بنية جاهزة للمهام المتكررة: التوجيه، قاعدة البيانات (Eloquent)، المصادقة، الطوابير، الكاش، البريد، والاختبار.', 'يعتمد على نمط MVC (Model-View-Controller) ومبني حول Service Container يدير إنشاء الكائنات واعتمادياتها.'],
    why: ['بدون إطار عمل تكتب يدويًا: موجّه مسارات، طبقة قاعدة بيانات، حماية CSRF، تشفير كلمات المرور، جلسات... وكل ذلك عرضة للأخطاء الأمنية. Laravel يعطيك حلولًا مجرّبة ومتسقة.'],
    problem: ['مشاريع PHP التقليدية تنتهي غالبًا بملفات تخلط SQL و HTML ومنطق العمل (Spaghetti Code)، ويصعب اختبارها وصيانتها.'],
    internals: [
      'كل طلب يدخل من public/index.php ← يُحمّل Composer autoloader ← يُنشأ التطبيق من bootstrap/app.php.',
      'الـ HTTP Kernel يمرر الطلب عبر سلسلة Middleware العامة (مثل الجلسات و CSRF)، ثم الـ Router يطابق المسار، ثم Middleware المسار، ثم Controller.',
      'الـ Controller يستخدم Models و Services ويعيد Response (View أو JSON أو Redirect)، فيعود عبر نفس Middleware بالترتيب المعاكس ثم يُرسل للمتصفح.',
      'منذ Laravel 11 (ويستمر في 12) أصبح الهيكل مبسطًا: إعداد المسارات والـ Middleware والاستثناءات في bootstrap/app.php بدل ملفات Kernel المنفصلة.'
    ],
    whereFits: 'هذا هو الإطار الكامل الذي تعمل داخله كل الدروس التالية.',
    realWorld: 'متجر إلكتروني: Routes للمنتجات، Controllers للطلبات، Models للمنتجات والعملاء، Views لعرض الصفحات، Jobs لإرسال الفواتير، و Policies لصلاحيات الإدارة.',
    terms: [{ en: 'MVC', ar: 'نموذج-عرض-متحكم' }, { en: 'Request Lifecycle', ar: 'دورة حياة الطلب' }, { en: 'Kernel', ar: 'النواة' }, { en: 'Middleware', ar: 'وسيط' }],
    interactiveDiagram: 'request-lifecycle',
    code: [{
      path: 'bootstrap/app.php', lang: 'php', responsibility: 'نقطة إعداد التطبيق في Laravel 11/12',
      code: `<?php

use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Exceptions;
use Illuminate\\Foundation\\Configuration\\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        //
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();`,
      notes: [
        { lines: '7', text: 'إنشاء التطبيق وتحديد مجلد المشروع.' },
        { lines: '8-12', text: 'تسجيل ملفات المسارات. health يضيف مسار /up لفحص سلامة التطبيق. routes/api.php تُضاف بالأمر php artisan install:api.' },
        { lines: '13-15', text: 'تسجيل وتعديل الـ Middleware (aliases, groups).' },
        { lines: '16-18', text: 'تخصيص طريقة عرض/تسجيل الاستثناءات.' }
      ]
    }, {
      path: 'routes/web.php', lang: 'php', responsibility: 'مثال MVC كامل في مسار واحد',
      code: `<?php

use App\\Http\\Controllers\\ProductController;
use Illuminate\\Support\\Facades\\Route;

Route::get('/products/{product}', [ProductController::class, 'show'])
    ->name('products.show');`,
      notes: [{ lines: '6', text: 'Route → Controller@show. {product} يتحول إلى Model تلقائيًا (Route Model Binding).' }]
    }, {
      path: 'app/Http/Controllers/ProductController.php', lang: 'php', responsibility: 'الـ C في MVC',
      code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Product;
use Illuminate\\View\\View;

class ProductController extends Controller
{
    public function show(Product $product): View
    {
        return view('products.show', [
            'product' => $product->load('category'),
        ]);
    }
}`,
      notes: [{ lines: '10', text: 'Laravel يجلب المنتج بالمعرّف أو يعيد 404 تلقائيًا.' }, { lines: '12-14', text: 'الـ V: نعيد قالب Blade مع البيانات.' }]
    }],
    flow: ['public/index.php يستقبل GET /products/5.', 'bootstrap/app.php ينشئ التطبيق ويحمّل الـ Service Providers.', 'Middleware عامة: الجلسة، CSRF، الكوكيز المشفرة.', 'Router يطابق المسار ← Route Model Binding يجلب Product #5.', 'ProductController@show يعيد View.', 'الـ Response يعود عبر Middleware ويُرسل للمتصفح.'],
    expected: 'صفحة HTML للمنتج 5، أو صفحة 404 إن لم يوجد.',
    mistakes: [
      { wrong: 'وضع منطق العمل والاستعلامات في Blade.', fix: 'الـ View للعرض فقط؛ المنطق في Controller/Service والبيانات في Model.' },
      { wrong: 'تعديل ملفات vendor/.', fix: 'لا تعدّل حزم Composer؛ وسّعها عبر Service Providers أو الوراثة.' }
    ],
    security: ['Laravel يوفر حماية CSRF و XSS (عبر {{ }}) و SQL Injection (عبر bindings) افتراضيًا — لا تعطّلها.', 'APP_DEBUG=false في الإنتاج دائمًا.'],
    performance: ['في الإنتاج: php artisan optimize يخزّن config و routes و views و events مؤقتًا.'],
    exercise: { task: 'أنشئ مشروعًا جديدًا، افتح bootstrap/app.php و routes/web.php، وتتبع مسار طلب الصفحة الرئيسية حتى welcome.blade.php.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ما أول ملف PHP يستقبل كل طلب HTTP في Laravel؟', options: ['routes/web.php', 'public/index.php', 'app/Http/Kernel.php', 'config/app.php'], answer: 1, explanation: 'خادم الويب يوجّه كل الطلبات إلى public/index.php، وهو يحمّل autoloader ويُقلع التطبيق.' },
      { id: 'q2', type: 'tf', question: 'في Laravel 12 يُسجَّل الـ Middleware في app/Http/Kernel.php.', options: ['صح', 'خطأ'], answer: 1, explanation: 'منذ Laravel 11 أُزيل Kernel من هيكل التطبيقات الجديدة وأصبح الإعداد في bootstrap/app.php عبر withMiddleware(). المشاريع المرقّاة من إصدارات قديمة قد تحتفظ بالهيكل القديم.' }
    ],
    versionNotes: [{ version: 'Laravel 13', text: 'صدر في مارس 2026 ويتطلب PHP 8.3+. Laravel 12 يدعم PHP 8.2–8.5 ويتلقى إصلاحات أمنية حتى 24 فبراير 2027. هيكل المشروع نفسه بين 12 و 13.' }]
  },

  'routes': {
    what: ['المسارات (Routes) تربط عنوان URL وطريقة HTTP (GET, POST, PUT, PATCH, DELETE) بالكود الذي يعالجه. تُعرَّف في routes/web.php (للصفحات مع الجلسات و CSRF) و routes/api.php (للـ API بدون حالة).'],
    why: ['تحدد شكل تطبيقك الخارجي (URLs) بشكل مركزي واضح، مع تسمية المسارات لتوليد الروابط دون كتابتها يدويًا.'],
    problem: ['كتابة روابط ثابتة مثل /admin/products/5/edit في كل مكان؛ تغيير المسار يعني البحث في كل القوالب.'],
    internals: ['الـ Router يجمع المسارات في RouteCollection ويطابق الطلب بالترتيب. المعاملات {id} تُستخرج، والاختيارية {id?}، والقيود عبر where() أو whereNumber().', 'Route Model Binding: إذا كان اسم المعامل يطابق متغيرًا من نوع Model في الـ Controller، يُجلب السجل تلقائيًا أو 404. يمكن الربط بعمود آخر: {post:slug}.', 'php artisan route:cache يحوّل المسارات لملف مخزن مؤقت سريع (يتطلب ألا تستخدم Closures في المسارات).'],
    whereFits: 'أول طبقة بعد الـ Middleware العامة.',
    realWorld: 'لوحة إدارة: مجموعة مسارات /admin بـ middleware auth و can:access-admin، و Resource Routes للمنتجات.',
    code: [{
      path: 'routes/web.php', lang: 'php', responsibility: 'أنماط المسارات الأساسية',
      code: `<?php

use App\\Http\\Controllers\\Admin\\ProductController;
use App\\Http\\Controllers\\PostController;
use Illuminate\\Support\\Facades\\Route;

Route::get('/', fn () => view('welcome'))->name('home');

// binding by slug instead of id
Route::get('/blog/{post:slug}', [PostController::class, 'show'])->name('posts.show');

// group: shared prefix, name prefix and middleware
Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'verified', 'can:access-admin'])
    ->group(function () {
        Route::resource('products', ProductController::class)->except(['show']);
        Route::patch('products/{product}/publish', [ProductController::class, 'publish'])
            ->name('products.publish');
    });

Route::fallback(fn () => abort(404));`,
      notes: [
        { lines: '7', text: 'name() يسمح بـ route(\'home\') في أي مكان.' },
        { lines: '10', text: '{post:slug} يجلب Post حيث slug = القيمة.' },
        { lines: '13-16', text: 'المجموعة تطبق البادئة /admin والاسم admin. والـ Middleware على كل ما بداخلها.' },
        { lines: '17', text: 'Resource ينشئ 7 مسارات CRUD قياسية (index, create, store, show, edit, update, destroy) — استثنينا show.' },
        { lines: '22', text: 'fallback للمسارات غير الموجودة.' }
      ]
    }, {
      path: 'resources/views/admin/products/index.blade.php', lang: 'blade', responsibility: 'توليد الروابط بالأسماء',
      code: `<a href="{{ route('admin.products.edit', $product) }}">تعديل</a>

<form method="POST" action="{{ route('admin.products.publish', $product) }}">
    @csrf
    @method('PATCH')
    <button type="submit">نشر</button>
</form>`,
      notes: [{ lines: '1', text: 'route() يولّد /admin/products/5/edit من الاسم والموديل.' }, { lines: '4-5', text: '@csrf إلزامي لنماذج web، و @method لمحاكاة PATCH/DELETE.' }]
    }],
    flow: ['PATCH /admin/products/5/publish يصل.', 'المطابقة مع مسار admin.products.publish.', 'Middleware: auth ← verified ← can:access-admin.', 'Binding: Product #5.', 'ProductController@publish.'],
    expected: 'php artisan route:list --path=admin يعرض 7 مسارات (6 من resource + publish).',
    mistakes: [
      { wrong: 'تعريف /products/create بعد /products/{product}.', fix: 'المسارات تُطابق بالترتيب؛ المسارات الثابتة أولًا (Resource يرتبها لك).' },
      { wrong: 'استخدام GET لعمليات تغيّر البيانات (حذف).', fix: 'GET للقراءة فقط؛ الحذف DELETE عبر نموذج مع CSRF.' }
    ],
    security: ['لا تعتمد على إخفاء الروابط؛ احمِ المسار بـ Middleware و Policies.', 'Route Model Binding لا يتحقق من الملكية — ما زلت تحتاج authorize().'],
    performance: ['route:cache في الإنتاج يسرّع تسجيل المسارات بشكل ملحوظ في التطبيقات الكبيرة.'],
    exercise: { task: 'أنشئ مجموعة مسارات /account بـ middleware auth، فيها profile و orders (resource بـ only index و show).' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'كم مسارًا ينشئ Route::resource(\'products\', ...) افتراضيًا؟', options: ['4', '5', '7', '9'], answer: 2, explanation: 'index, create, store, show, edit, update, destroy. ويستخدم Route::apiResource 5 مسارات (بدون create و edit).' },
      { id: 'q2', type: 'code', question: 'ماذا يفعل {post:slug}؟', code: "Route::get('/blog/{post:slug}', ...)", options: ['يتحقق أن slug نص', 'يجلب Post بعمود slug بدل id', 'ينشئ slug تلقائيًا', 'لا شيء'], answer: 1, explanation: 'تحديد عمود الربط في Route Model Binding.' }
    ]
  },

  'controllers': {
    what: ['الـ Controller كلاس يجمع منطق معالجة الطلبات المرتبطة بمورد واحد. يستقبل Request، يستدعي Models/Services، ويعيد Response.', 'الـ Request يغلف كل بيانات الطلب (المدخلات، الملفات، الرؤوس، المستخدم)، والـ Response هو ما يُرسل للمتصفح: View أو JSON أو Redirect أو ملف.'],
    why: ['تنظيم الكود: بدل Closures كثيرة في routes، كل مورد له كلاس واضح قابل للاختبار وحقن الاعتماديات.'],
    problem: ['ملف routes/web.php بآلاف الأسطر من Closures غير قابلة للتخزين المؤقت أو إعادة الاستخدام.'],
    internals: ['Laravel ينشئ الـ Controller عبر Service Container، فيمكن حقن أي اعتمادية في الـ constructor أو في معاملات الدالة (Method Injection).', 'Resource Controller يُنشأ بـ php artisan make:controller ProductController --resource --model=Product.', 'Controller Middleware في Laravel 11+: تطبيق واجهة HasMiddleware ودالة ساكنة middleware().'],
    whereFits: 'بين المسارات وطبقة المنطق (Services) والعرض.',
    realWorld: 'ProductController في متجر: index للقائمة مع فلترة، store لإضافة منتج، update للتعديل.',
    code: [{
      path: 'app/Http/Controllers/Admin/ProductController.php', lang: 'php', responsibility: 'CRUD المنتجات',
      code: `<?php

namespace App\\Http\\Controllers\\Admin;

use App\\Http\\Controllers\\Controller;
use App\\Http\\Requests\\StoreProductRequest;
use App\\Models\\Product;
use Illuminate\\Http\\RedirectResponse;
use Illuminate\\Http\\Request;
use Illuminate\\Routing\\Controllers\\HasMiddleware;
use Illuminate\\Routing\\Controllers\\Middleware;
use Illuminate\\Support\\Facades\\Gate;
use Illuminate\\View\\View;

class ProductController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('auth'),
            new Middleware('can:manage-products', except: ['index']),
        ];
    }

    public function index(Request $request): View
    {
        $products = Product::query()
            ->when($request->string('q')->isNotEmpty(),
                fn ($q) => $q->where('name', 'like', '%'.$request->string('q').'%'))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return view('admin.products.index', compact('products'));
    }

    public function store(StoreProductRequest $request): RedirectResponse
    {
        $product = Product::create($request->validated());

        return redirect()
            ->route('admin.products.edit', $product)
            ->with('status', 'تم إنشاء المنتج');
    }

    public function destroy(Product $product): RedirectResponse
    {
        Gate::authorize('delete', $product);
        $product->delete();

        return back()->with('status', 'تم الحذف');
    }
}`,
      notes: [
        { lines: '15', text: 'HasMiddleware: طريقة Laravel 11+ لتعريف Middleware داخل الـ Controller.' },
        { lines: '21', text: 'except يستثني index من الصلاحية.' },
        { lines: '25', text: 'Method Injection: Laravel يمرر الـ Request الحالي.' },
        { lines: '28', text: '$request->string() تعيد Stringable وتتعامل مع القيم الفارغة بأمان.' },
        { lines: '32', text: 'withQueryString يحافظ على ?q= في روابط الترقيم.' },
        { lines: '37', text: 'Form Request يتحقق قبل دخول الدالة؛ validated() تعيد الحقول المتحقق منها فقط.' },
        { lines: '41-43', text: 'Redirect مع Flash Message في الجلسة.' },
        { lines: '48', text: 'Gate::authorize يستدعي ProductPolicy@delete ويرمي 403. في Laravel 11/12 الـ Controller الأساسي فارغ ولا يحتوي $this->authorize() إلا إذا أضفت trait AuthorizesRequests.' }
      ]
    }],
    flow: ['POST /admin/products → Middleware (auth, can:manage-products).', 'StoreProductRequest: authorize() ثم rules() — عند الفشل Redirect مع الأخطاء.', 'store(): create ← redirect مع رسالة.'],
    expected: 'بعد الإرسال الناجح: انتقال لصفحة التعديل مع رسالة "تم إنشاء المنتج".',
    mistakes: [
      { wrong: 'Product::create($request->all()).', fix: 'استخدم $request->validated() لتمرير الحقول المتحقق منها فقط.' },
      { wrong: 'Controller بـ 500 سطر يحتوي حسابات الأسعار والبريد والمخزون.', fix: 'انقل منطق العمل إلى Services/Actions (الوحدة 09).' }
    ],
    security: ['التحقق والتفويض قبل أي كتابة.', 'لا تعرض استثناءات أو SQL للمستخدم؛ دع معالج الاستثناءات يتولاها.'],
    performance: ['paginate بدل get() للقوائم.', 'Eager loading للعلاقات المعروضة.'],
    exercise: { task: 'أنشئ Resource Controller كاملًا للتصنيفات (Categories) مع StoreCategoryRequest و UpdateCategoryRequest.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'كيف تعرّف Middleware داخل Controller في Laravel 11/12؟', options: ['$this->middleware() في الـ constructor فقط', 'تطبيق HasMiddleware ودالة static middleware()', 'في config/app.php', 'غير ممكن'], answer: 1, explanation: 'Laravel 11 أزال $this->middleware() من الـ Controller الأساسي وأضاف واجهة HasMiddleware.' },
      { id: 'q2', type: 'mcq', question: 'لماذا validated() أفضل من all()؟', options: ['أسرع', 'تعيد فقط الحقول التي لها قواعد تحقق، فتمنع تمرير حقول غير متوقعة', 'تشفّر البيانات', 'لا فرق'], answer: 1, explanation: 'حقول مثل is_admin لن تمر إن لم تكن ضمن القواعد، وهذا يدعم حماية Mass Assignment.' }
    ]
  },

  'middleware': {
    what: ['الـ Middleware طبقة تفحص أو تعدّل الطلب قبل وصوله للـ Controller، أو الاستجابة بعد خروجها. أمثلة: التحقق من تسجيل الدخول، اللغة، تحديد المعدل، تسجيل الطلبات.'],
    why: ['لتطبيق قاعدة على مجموعة مسارات من مكان واحد بدل تكرارها في كل Controller.'],
    problem: ['تكرار if (! auth()->check()) في كل دالة، أو نسيانها في واحدة.'],
    internals: ['تُنفذ كخط أنابيب (Pipeline): كل Middleware يستقبل $request و $next؛ يستدعي $next($request) لتمرير الطلب للطبقة التالية، ويمكنه تعديل الاستجابة العائدة.', 'أنواع: Global (كل الطلبات)، Groups (web, api)، و Route Middleware (بالاسم المستعار alias). في Laravel 11/12 تُسجّل في bootstrap/app.php.'],
    whereFits: 'بين الـ Router والـ Controller.',
    realWorld: 'Middleware يضبط لغة التطبيق من تفضيل المستخدم، وآخر يمنع الحسابات الموقوفة.',
    interactiveDiagram: 'middleware-pipeline',
    code: [{
      path: 'app/Http/Middleware/EnsureAccountIsActive.php', lang: 'php', responsibility: 'منع الحسابات الموقوفة',
      code: `<?php

namespace App\\Http\\Middleware;

use Closure;
use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpFoundation\\Response;

class EnsureAccountIsActive
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->user()?->suspended_at !== null) {
            auth()->logout();
            $request->session()->invalidate();

            return redirect()->route('login')
                ->withErrors(['email' => 'تم إيقاف الحساب. تواصل مع الإدارة.']);
        }

        return $next($request);
    }
}`,
      notes: [{ lines: '11', text: 'التوقيع القياسي: الطلب و $next.' }, { lines: '13-18', text: 'إيقاف الطلب مبكرًا بإعادة استجابة دون استدعاء $next.' }, { lines: '21', text: 'تمرير الطلب للطبقة التالية.' }]
    }, {
      path: 'bootstrap/app.php', lang: 'php', responsibility: 'تسجيل الاسم المستعار وإضافته لمجموعة web',
      code: `->withMiddleware(function (Middleware $middleware) {
    $middleware->alias([
        'active' => \\App\\Http\\Middleware\\EnsureAccountIsActive::class,
    ]);

    $middleware->web(append: [
        \\App\\Http\\Middleware\\SetLocale::class,
    ]);
})`,
      notes: [{ lines: '2-4', text: 'alias لاستخدامه بالاسم: ->middleware(\'active\').' }, { lines: '6-8', text: 'إضافة Middleware لكل مسارات web.' }]
    }],
    flow: ['الطلب ← Global middleware ← web group (sessions, CSRF, SetLocale) ← auth ← active ← Controller.', 'الاستجابة تعود بالترتيب العكسي.'],
    mistakes: [
      { wrong: 'نسيان return $next($request).', fix: 'بدونه لن يصل الطلب للـ Controller.' },
      { wrong: 'تنفيذ استعلامات ثقيلة في Middleware عام.', fix: 'كل طلب سيدفع التكلفة؛ استخدم Cache أو طبّقه على مسارات محددة.' }
    ],
    security: ['ترتيب Middleware مهم: auth قبل أي شيء يعتمد على المستخدم.', 'Middleware للتفويض العام، و Policies للتفويض على مستوى السجل.'],
    performance: ['Terminable middleware (terminate()) لتنفيذ أعمال بعد إرسال الاستجابة.'],
    exercise: { task: 'اكتب Middleware اسمه SetLocale يقرأ $request->user()?->locale أو رأس Accept-Language ويستدعي app()->setLocale().', challenge: 'middleware-locale' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ماذا يحدث إن أعاد Middleware redirect دون استدعاء $next؟', options: ['خطأ', 'يتوقف الطلب ولا يصل للـ Controller', 'يُنفذ الـ Controller ثم redirect', 'يُتجاهل'], answer: 1, explanation: 'هذا أسلوب "الإيقاف المبكر"، مثل Middleware auth الذي يعيد للتسجيل.' }
    ]
  },

  'blade-components': {
    what: ['Blade محرك القوالب في Laravel: يحوّل الملفات .blade.php إلى PHP مخزن مؤقتًا. يوفر {{ }} للطباعة الآمنة، والتوجيهات @if و @foreach، و Layouts و Components لإعادة الاستخدام.'],
    why: ['لتقسيم الواجهة إلى قطع قابلة لإعادة الاستخدام (زر، تنبيه، بطاقة، تخطيط) بدل نسخ HTML.'],
    problem: ['تكرار نفس header و sidebar في كل صفحة، وتعديل زر في 40 ملفًا.'],
    internals: ['{{ $x }} تمرر القيمة عبر htmlspecialchars لمنع XSS. {!! $x !!} تطبع بدون حماية.', 'المكونات المجهولة (Anonymous) ملفات في resources/views/components تُستدعى بـ <x-name>. @props تعرّف الخصائص و $attributes تجمع باقي السمات. المكونات بكلاس تُنشأ بـ make:component وتملك منطقًا.', '$slot للمحتوى الافتراضي، و <x-slot:title> للفتحات المسماة.'],
    whereFits: 'طبقة العرض (V في MVC)، وأساس قوالب Livewire.',
    realWorld: 'تخطيط لوحة الإدارة <x-layouts.admin> ومكوّن <x-alert type="success">.',
    code: [{
      path: 'resources/views/components/alert.blade.php', lang: 'blade', responsibility: 'مكوّن مجهول بخصائص',
      code: `@props(['type' => 'info', 'dismissible' => false])

@php
    $classes = match ($type) {
        'success' => 'bg-green-50 text-green-800',
        'error'   => 'bg-red-50 text-red-800',
        default   => 'bg-blue-50 text-blue-800',
    };
@endphp

<div {{ $attributes->merge(['class' => "rounded p-3 $classes", 'role' => 'alert']) }}>
    {{ $slot }}
    @if ($dismissible)
        <button type="button" aria-label="إغلاق">×</button>
    @endif
</div>`,
      notes: [{ lines: '1', text: 'الخصائص المعروفة مع قيم افتراضية.' }, { lines: '11', text: 'merge يدمج class المرسلة من المستخدم مع الافتراضية.' }, { lines: '12', text: 'المحتوى بين الوسمين.' }]
    }, {
      path: 'resources/views/components/layouts/admin.blade.php', lang: 'blade', responsibility: 'تخطيط بفتحات مسماة',
      code: `<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" dir="rtl">
<head>
    <title>{{ $title ?? config('app.name') }}</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <header>{{ $header ?? '' }}</header>
    <main>{{ $slot }}</main>
</body>
</html>`,
      notes: [{ lines: '4', text: 'فتحة مسماة اختيارية title.' }, { lines: '5', text: '@vite يحمّل الأصول المبنية بـ Vite.' }]
    }, {
      path: 'resources/views/admin/dashboard.blade.php', lang: 'blade', responsibility: 'استخدام التخطيط والمكوّن',
      code: `<x-layouts.admin>
    <x-slot:title>لوحة التحكم</x-slot:title>
    <x-slot:header><h1>مرحبًا {{ auth()->user()->name }}</h1></x-slot:header>

    <x-alert type="success" class="mb-4">تم حفظ الإعدادات</x-alert>

    @forelse ($orders as $order)
        <p>{{ $order->reference }}</p>
    @empty
        <p>لا توجد طلبات</p>
    @endforelse
</x-layouts.admin>`,
      notes: [{ lines: '3', text: '{{ }} تهرب الاسم حتى لو احتوى <script>.' }, { lines: '5', text: 'class هنا تُدمج مع classes المكوّن.' }]
    }],
    flow: ['view(\'admin.dashboard\') ← Blade يترجم الملف إلى PHP في storage/framework/views (مرة واحدة).', 'يُرسم التخطيط ويُحقن المحتوى في $slot والفتحات.'],
    mistakes: [
      { wrong: 'استخدام {!! $comment->body !!} لمحتوى المستخدم.', fix: 'استخدم {{ }}، أو نظّف HTML بمكتبة Purifier إن احتجت تنسيقًا.' },
      { wrong: 'استعلامات قاعدة بيانات داخل القوالب.', fix: 'جهّز البيانات في Controller/Component.' }
    ],
    security: ['{{ }} يحمي من XSS؛ {!! !!} خطر مع أي محتوى من المستخدم.', 'انتبه لسمات مثل href="{{ $url }}" مع روابط javascript: — تحقق من الروابط.'],
    performance: ['php artisan view:cache في الإنتاج.'],
    exercise: { task: 'أنشئ مكوّن <x-card> بفتحة title و footer، واستخدمه لعرض 3 بطاقات إحصائية.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ما الفرق بين {{ $x }} و {!! $x !!}؟', options: ['لا فرق', 'الأولى تهرب HTML لحماية XSS والثانية تطبع كما هو', 'الثانية أسرع وآمنة', 'الأولى للأرقام فقط'], answer: 1, explanation: 'الطباعة غير المهربة يجب أن تقتصر على محتوى موثوق تمامًا.' }
    ]
  },

  'service-container': {
    what: ['حاوية الخدمات (Service Container) أداة Laravel لإنشاء الكائنات وحل اعتمادياتها تلقائيًا. حقن الاعتماديات (Dependency Injection) يعني أن الكلاس يستقبل ما يحتاجه من الخارج بدل إنشائه بنفسه بـ new.'],
    why: ['يجعل الكود قابلًا للاختبار والتبديل: PaymentService يعتمد على واجهة PaymentGateway؛ في الإنتاج Stripe، وفي الاختبار Fake — دون تغيير سطر في الخدمة.'],
    problem: ['new StripeGateway(config(...)) داخل الخدمة يربطها بمزود واحد، ويجعل الاختبار يرسل طلبات حقيقية.'],
    internals: ['Autowiring: عند طلب كلاس، تقرأ الحاوية constructor بالـ Reflection، وتحل كل معامل بنوعه بشكل متكرر.', 'للواجهات (Interfaces) يجب إخبار الحاوية بالتنفيذ: $this->app->bind(Interface::class, Impl::class). singleton() ينشئ نسخة واحدة طوال الطلب/العملية. scoped() نسخة لكل طلب (مهم مع Octane والطوابير).', 'Contextual binding: when(A::class)->needs(I::class)->give(B::class).'],
    whereFits: 'تحت كل شيء: Controllers و Jobs و Listeners و Commands و Livewire تُنشأ عبر الحاوية.',
    realWorld: 'بوابة دفع قابلة للتبديل حسب الدولة، و SmsSender يختلف بين البيئات.',
    interactiveDiagram: 'container-resolution',
    code: [{
      path: 'app/Contracts/PaymentGateway.php', lang: 'php', responsibility: 'العقد (الواجهة)',
      code: `<?php

namespace App\\Contracts;

use App\\Data\\ChargeResult;

interface PaymentGateway
{
    public function charge(int $amountInCents, string $currency, string $token): ChargeResult;
}`
    }, {
      path: 'app/Services/CheckoutService.php', lang: 'php', responsibility: 'تعتمد على الواجهة لا على تنفيذ محدد',
      code: `<?php

namespace App\\Services;

use App\\Contracts\\PaymentGateway;
use App\\Models\\Order;

class CheckoutService
{
    public function __construct(private PaymentGateway $gateway) {}

    public function pay(Order $order, string $token): bool
    {
        $result = $this->gateway->charge($order->total_cents, $order->currency, $token);
        $order->update(['status' => $result->successful ? 'paid' : 'failed']);

        return $result->successful;
    }
}`,
      notes: [{ lines: '10', text: 'Constructor Property Promotion + حقن الواجهة. لا يوجد new هنا.' }]
    }, {
      path: 'app/Providers/AppServiceProvider.php', lang: 'php', responsibility: 'ربط الواجهة بالتنفيذ',
      code: `<?php

namespace App\\Providers;

use App\\Contracts\\PaymentGateway;
use App\\Services\\Payments\\StripeGateway;
use Illuminate\\Support\\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(PaymentGateway::class, function ($app) {
            return new StripeGateway(config('services.stripe.secret'));
        });
    }
}`,
      notes: [{ lines: '13-15', text: 'عند طلب PaymentGateway تعيد الحاوية نسخة StripeGateway واحدة.' }]
    }, {
      path: 'tests/Feature/CheckoutTest.php', lang: 'php', responsibility: 'التبديل في الاختبار',
      code: `<?php

use App\\Contracts\\PaymentGateway;
use App\\Services\\Payments\\FakeGateway;

beforeEach(function () {
    $this->app->instance(PaymentGateway::class, new FakeGateway(succeeds: true));
});`,
      notes: [{ lines: '7', text: 'instance() يستبدل الربط بكائن جاهز. CheckoutService لم يتغير.' }]
    }],
    flow: ['Controller يطلب CheckoutService في الـ constructor.', 'الحاوية: CheckoutService يحتاج PaymentGateway ← واجهة ← تبحث عن ربط ← singleton StripeGateway.', 'تنشئ CheckoutService وتحقنه.'],
    mistakes: [
      { wrong: 'app(Service::class) في كل مكان (Service Locator).', fix: 'فضّل الحقن عبر الـ constructor؛ الاعتماديات تصبح واضحة.' },
      { wrong: 'حقن واجهة دون ربطها.', fix: 'خطأ "Target [Interface] is not instantiable" يعني أنك نسيت bind.' },
      { wrong: 'singleton يحتفظ بحالة المستخدم مع Octane.', fix: 'استخدم scoped() للحالة الخاصة بالطلب.' }
    ],
    security: ['لا تخزن بيانات مستخدم في singleton في بيئات العمليات الطويلة (Octane, queue workers).'],
    performance: ['singleton يوفر إعادة الإنشاء للكائنات المكلفة (عملاء HTTP).'],
    exercise: { task: 'أنشئ واجهة SmsSender بتنفيذين: LogSmsSender (محلي) و TwilioSmsSender، واربط أحدهما حسب app()->environment().' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ما الذي يسبب الخطأ "Target [App\\Contracts\\PaymentGateway] is not instantiable"؟', options: ['الكلاس غير موجود', 'لم يُربط تنفيذ للواجهة في الحاوية', 'خطأ في Composer', 'Middleware'], answer: 1, explanation: 'الواجهة لا يمكن إنشاؤها؛ يجب bind/singleton لتنفيذ.' },
      { id: 'q2', type: 'mcq', question: 'الفرق بين bind و singleton؟', options: ['لا فرق', 'bind ينشئ نسخة جديدة كل مرة، singleton نسخة واحدة يعاد استخدامها', 'singleton للواجهات فقط', 'bind أسرع دائمًا'], answer: 1, explanation: 'singleton مناسب للخدمات عديمة الحالة أو المكلفة الإنشاء.' }
    ]
  },

  'service-providers': {
    what: ['مزود الخدمة (Service Provider) هو المكان المركزي لتهيئة التطبيق: تسجيل الروابط في الحاوية (register) وتنفيذ إعدادات بعد تحميل كل شيء (boot) مثل Gates و Observers و View Composers و Rate Limiters.'],
    why: ['كل حزمة وكل جزء من Laravel يُقلع عبر Provider؛ هو "نقطة التوصيل" لتطبيقك.'],
    problem: ['إعدادات متناثرة في الـ Controllers أو ملفات عشوائية.'],
    internals: ['ترتيب الإقلاع: register() لكل الـ Providers أولًا، ثم boot() لكلها. لذلك لا تستخدم خدمات أخرى داخل register.', 'التسجيل في bootstrap/providers.php (Laravel 11+). make:provider يضيفه تلقائيًا. الحزم تُكتشف تلقائيًا (Package Discovery).'],
    whereFits: 'مرحلة إقلاع التطبيق قبل معالجة الطلب.',
    realWorld: 'BillingServiceProvider يربط بوابة الدفع ويعرّف Gate للفواتير ويسجل Observer للطلبات.',
    code: [{
      path: 'app/Providers/AppServiceProvider.php', lang: 'php', responsibility: 'register و boot',
      code: `<?php

namespace App\\Providers;

use App\\Models\\User;
use Illuminate\\Cache\\RateLimiting\\Limit;
use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Gate;
use Illuminate\\Support\\Facades\\RateLimiter;
use Illuminate\\Support\\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // bindings only
    }

    public function boot(): void
    {
        Model::preventLazyLoading(! $this->app->isProduction());

        Gate::define('access-admin', fn (User $user) => $user->is_admin);

        RateLimiter::for('api', fn (Request $request) =>
            Limit::perMinute(60)->by($request->user()?->id ?: $request->ip()));
    }
}`,
      notes: [{ lines: '15-18', text: 'register: روابط الحاوية فقط.' }, { lines: '22', text: 'يكشف مشاكل N+1 أثناء التطوير برمي استثناء.' }, { lines: '24', text: 'Gate عام يُستخدم في can:access-admin.' }, { lines: '26-27', text: 'تعريف محدد معدل اسمه api.' }]
    }],
    flow: ['التطبيق يقرأ bootstrap/providers.php + الحزم المكتشفة.', 'استدعاء register() للجميع.', 'استدعاء boot() للجميع.', 'معالجة الطلب.'],
    mistakes: [{ wrong: 'استخدام Gate أو Route داخل register().', fix: 'ضعها في boot() حيث تكون كل الخدمات جاهزة.' }],
    security: ['عرّف Gates و Policies في مكان مركزي واحد يسهل مراجعته.'],
    performance: ['Deferred Providers (DeferrableProvider) لا تُحمّل إلا عند طلب خدماتها.'],
    exercise: { task: 'أنشئ make:provider BillingServiceProvider وانقل ربط PaymentGateway إليه.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'أين تعرّف Gate::define؟', options: ['register()', 'boot()', 'routes/web.php فقط', 'config/auth.php'], answer: 1, explanation: 'boot() تُنفّذ بعد تسجيل كل الخدمات، فهي المكان الصحيح للتهيئة التي تعتمد على خدمات أخرى.' }]
  },

  'facades': {
    what: ['الـ Facade واجهة ساكنة (Static) لخدمة موجودة في الحاوية: Cache::get() تعني فعليًا app(\'cache\')->get(). الدوال المساعدة (Helpers) مثل cache(), route(), now(), auth() تقدم وصولًا مختصرًا مماثلًا.'],
    why: ['صياغة مختصرة وقابلة للقراءة، مع بقاء القابلية للاختبار لأن Laravel يستطيع استبدال الخدمة خلف الـ Facade.'],
    problem: ['الكلاسات الساكنة الحقيقية لا يمكن استبدالها في الاختبار؛ Facades تحل ذلك.'],
    internals: ['كل Facade يرث Illuminate\\Support\\Facades\\Facade ويعرّف getFacadeAccessor() بمفتاح الخدمة. عند استدعاء دالة ساكنة، تلتقطها __callStatic وتمررها للكائن الحقيقي من الحاوية.', 'في الاختبار: Mail::fake() و Queue::fake() تستبدل الخدمة بنسخة مزيفة.'],
    whereFits: 'في أي مكان؛ لكن في الكلاسات الأساسية (Services) يُفضّل حقن الاعتماديات لوضوح ما يعتمد عليه الكلاس.',
    realWorld: 'Cache::remember() في Repository، و Storage::disk(\'s3\')->put() عند رفع الملفات.',
    code: [{
      path: 'app/Services/CurrencyRates.php', lang: 'php', responsibility: 'Facade مقابل الحقن',
      code: `<?php

namespace App\\Services;

use Illuminate\\Contracts\\Cache\\Repository as Cache;
use Illuminate\\Support\\Facades\\Http;

class CurrencyRates
{
    public function __construct(private Cache $cache) {}

    public function usdTo(string $currency): float
    {
        return $this->cache->remember("rates.usd.$currency", now()->addHour(), function () use ($currency) {
            return (float) Http::timeout(5)
                ->get(config('services.rates.url'), ['base' => 'USD'])
                ->throw()
                ->json("rates.$currency");
        });
    }
}`,
      notes: [{ lines: '5', text: 'حقن Contract الكاش (نفس خدمة Cache Facade).' }, { lines: '14', text: 'remember: من الكاش أو تنفيذ الدالة وتخزين النتيجة ساعة.' }, { lines: '15', text: 'Http Facade، و timeout يمنع الانتظار الطويل.' }, { lines: '17', text: 'throw() يرمي استثناء عند 4xx/5xx بدل تخزين نتيجة خاطئة.' }]
    }],
    flow: ['Http::get() ← Facade ← app(Factory::class)->get().'],
    mistakes: [{ wrong: 'استخدام عشرات الـ Facades في كلاس واحد.', fix: 'كثرتها علامة على مسؤوليات كثيرة؛ قسّم الكلاس.' }],
    security: ['ضع timeout لكل طلب HTTP خارجي.'],
    performance: ['الـ Facade يحل الخدمة مرة ويخزنها؛ التكلفة ضئيلة.'],
    exercise: { task: 'اكتب اختبارًا يستخدم Http::fake() لإرجاع سعر ثابت والتحقق من CurrencyRates.' },
    quiz: [{ id: 'q1', type: 'tf', question: 'الـ Facades في Laravel كلاسات ساكنة حقيقية لا يمكن استبدالها في الاختبار.', options: ['صح', 'خطأ'], answer: 1, explanation: 'هي وكيل ساكن لخدمة في الحاوية، ويمكن استبدالها بـ fake() أو shouldReceive().' }]
  }
}
