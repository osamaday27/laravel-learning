import type { LessonContent } from '@/types'

export const advanced: Record<string, LessonContent> = {
  'alpine-fundamentals': {
    what: ['Alpine.js مكتبة JavaScript خفيفة تضيف التفاعلية مباشرة في HTML عبر توجيهات (Directives): x-data يعرّف الحالة، x-model يربط الحقول، x-show و x-if للإظهار، x-for للتكرار، x-on للأحداث، x-bind للسمات، x-transition للحركة، x-ref للإشارة لعنصر، x-init للتهيئة.'],
    why: ['لتفاعلات الواجهة البحتة (قوائم، تبويبات، نوافذ) دون طلبات للخادم ودون بناء تطبيق Vue/React.'],
    problem: ['jQuery متناثر أو كتابة addEventListener يدوي في ملفات منفصلة عن HTML.'],
    internals: ['Alpine يمسح DOM بحثًا عن x-data وينشئ كائنًا تفاعليًا (Reactive Proxy)؛ أي تغيير في الحالة يحدّث العناصر المرتبطة تلقائيًا.', 'x-show يخفي بـ display:none (العنصر موجود)، x-if داخل <template> يضيف/يحذف العنصر من DOM. x-for يجب أن يكون على <template> مع :key.'],
    whereFits: 'داخل قوالب Blade، ومضمّن تلقائيًا مع Livewire 3.',
    realWorld: 'سلة مشتريات مصغرة: إضافة، تعديل الكمية، حساب الإجمالي فوريًا قبل الإرسال.',
    code: [{
      path: 'resources/views/components/mini-cart.blade.php', lang: 'blade', responsibility: 'سلة بـ Alpine فقط',
      code: `<div x-data="{
        open: false,
        items: [{ id: 1, name: 'Keyboard', price: 90, qty: 1 }],
        get total() { return this.items.reduce((s, i) => s + i.price * i.qty, 0) },
        remove(id) { this.items = this.items.filter(i => i.id !== id) }
     }"
     x-on:keydown.escape.window="open = false">

    <button type="button" x-on:click="open = !open" x-bind:aria-expanded="open">
        السلة (<span x-text="items.length"></span>)
    </button>

    <div x-show="open" x-transition x-on:click.outside="open = false">
        <template x-for="item in items" :key="item.id">
            <div>
                <span x-text="item.name"></span>
                <input type="number" min="1" x-model.number="item.qty">
                <button type="button" x-on:click="remove(item.id)">حذف</button>
            </div>
        </template>
        <template x-if="items.length === 0"><p>السلة فارغة</p></template>
        <p>الإجمالي: <strong x-text="total.toFixed(2)"></strong></p>
    </div>
</div>`,
      notes: [{ lines: '1-6', text: 'x-data: الحالة + getter محسوب + دالة.' }, { lines: '7', text: '.window للاستماع على مستوى النافذة.' }, { lines: '9', text: 'x-bind للسمات (اختصار :aria-expanded).' }, { lines: '13', text: 'x-transition للحركة، .outside للإغلاق عند النقر خارجها.' }, { lines: '14', text: 'x-for على template مع :key.' }, { lines: '17', text: '.number يحول القيمة لرقم.' }]
    }],
    flow: ['التحميل: Alpine يهيئ الحالة ويرسم العناصر.', 'تغيير الكمية ← items يتغير ← total يُعاد حسابه ← x-text يتحدث.'],
    mistakes: [{ wrong: 'x-for على div مباشرة.', fix: 'يجب أن يكون على <template> بعنصر جذر واحد.' }, { wrong: 'منطق تجاري حساس (أسعار نهائية) في Alpine.', fix: 'الأسعار النهائية تُحسب في الخادم.' }],
    security: ['x-html خطير مع محتوى المستخدم (XSS)؛ استخدم x-text.'],
    performance: ['Alpine خفيف جدًا؛ تجنب x-data ضخمة بآلاف العناصر.'],
    exercise: { task: 'أنشئ تبويبات (Tabs) بثلاثة أقسام مع x-show و x-transition، وتذكّر التبويب النشط في localStorage عبر x-init.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'الفرق بين x-show و x-if؟', options: ['لا فرق', 'x-show يخفي العنصر بـ CSS ويبقيه في DOM، x-if يضيفه ويحذفه من DOM', 'x-if أسرع دائمًا', 'x-show للنصوص فقط'], answer: 1, explanation: 'x-show أنسب للتبديل المتكرر، x-if عندما لا تريد العنصر موجودًا أصلًا.' }]
  },

  'api-resources': {
    what: ['REST API واجهة تتعامل مع الموارد عبر HTTP و JSON. API Resources في Laravel طبقة تحويل بين Model و JSON: تحدد بالضبط الحقول والتنسيق والعلاقات الظاهرة.'],
    why: ['إعادة Model مباشرة (return $user) قد يكشف أعمدة حساسة ويربط شكل الـ API بمخطط قاعدة البيانات.'],
    problem: ['تغيير اسم عمود في قاعدة البيانات يكسر تطبيق الموبايل.'],
    internals: ['JsonResource::toArray() تحدد المخرجات. whenLoaded() يضمّن العلاقة فقط إن حُملت مسبقًا (يمنع N+1). when() لحقول مشروطة.', 'Resource::collection($paginator) يضيف تلقائيًا links و meta للترقيم. apiResource ينشئ 5 مسارات بدون create/edit.'],
    whereFits: 'app/Http/Resources، يُعاد من Controllers في routes/api.php.',
    realWorld: 'API الأطباء والعيادات: GET /api/v1/doctors?specialty=cardiology مع العيادة والمواعيد المتاحة.',
    code: [{
      path: 'app/Http/Resources/DoctorResource.php', lang: 'php', responsibility: 'تمثيل JSON للطبيب',
      code: `<?php

namespace App\\Http\\Resources;

use Illuminate\\Http\\Request;
use Illuminate\\Http\\Resources\\Json\\JsonResource;

class DoctorResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'specialty' => $this->specialty,
            'fee' => (float) $this->consultation_fee,
            'clinic' => new ClinicResource($this->whenLoaded('clinic')),
            'phone' => $this->when($request->user()?->can('viewContact', $this->resource), $this->phone),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}`,
      notes: [{ lines: '16', text: 'اسم الحقل في الـ API مستقل عن اسم العمود.' }, { lines: '17', text: 'العيادة تظهر فقط إن حُملت بـ with(\'clinic\').' }, { lines: '18', text: 'حقل مشروط بصلاحية: يُحذف من JSON تمامًا إن لم يتحقق الشرط.' }]
    }, {
      path: 'app/Http/Controllers/Api/V1/DoctorController.php', lang: 'php', responsibility: 'قائمة وتفاصيل',
      code: `<?php

namespace App\\Http\\Controllers\\Api\\V1;

use App\\Http\\Controllers\\Controller;
use App\\Http\\Resources\\DoctorResource;
use App\\Models\\Doctor;
use Illuminate\\Http\\Request;

class DoctorController extends Controller
{
    public function index(Request $request)
    {
        $request->validate(['specialty' => ['nullable', 'string', 'max:50'], 'per_page' => ['nullable', 'integer', 'between:1,100']]);

        $doctors = Doctor::query()
            ->with('clinic')
            ->when($request->specialty, fn ($q, $s) => $q->where('specialty', $s))
            ->orderBy('name')
            ->paginate($request->integer('per_page', 20));

        return DoctorResource::collection($doctors);
    }

    public function show(Doctor $doctor)
    {
        return new DoctorResource($doctor->load('clinic'));
    }
}`,
      notes: [{ lines: '14', text: 'تحقق من معاملات الاستعلام أيضًا.' }, { lines: '22', text: 'يعيد {"data": [...], "links": {...}, "meta": {...}}.' }]
    }, {
      path: 'routes/api.php', lang: 'php', responsibility: 'مسارات بإصدار',
      code: `use App\\Http\\Controllers\\Api\\V1\\DoctorController;

Route::prefix('v1')->middleware('auth:sanctum')->group(function () {
    Route::apiResource('doctors', DoctorController::class)->only(['index', 'show']);
});`
    }],
    flow: ['GET /api/v1/doctors?specialty=cardiology ← auth:sanctum ← index ← استعلام مع with ← DoctorResource::collection ← JSON مع meta.'],
    expected: '{ "data": [ { "id": 1, "name": "...", "clinic": {...} } ], "links": {...}, "meta": { "current_page": 1, ... } }',
    mistakes: [{ wrong: 'return Doctor::all();', fix: 'Resources + paginate.' }, { wrong: 'استخدام $this->clinic بدل whenLoaded في Resource.', fix: 'يسبب N+1 عند عرض القوائم.' }],
    security: ['لا تكشف أعمدة داخلية (كلمات مرور، رموز، ملاحظات إدارية).', 'حقول مشروطة حسب الصلاحية بـ when().'],
    performance: ['with() + whenLoaded، وحد أعلى لـ per_page.'],
    exercise: { task: 'أنشئ ClinicResource و AppointmentResource، وأضف GET /api/v1/doctors/{doctor}/slots يعيد المواعيد المتاحة.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'ما فائدة whenLoaded(\'clinic\')؟', options: ['يحمل العلاقة دائمًا', 'يضمّن العلاقة فقط إن كانت محملة مسبقًا، فيمنع استعلامات N+1 المخفية', 'يخفي العلاقة', 'يخزنها مؤقتًا'], answer: 1, explanation: 'المتحكم يقرر ما يُحمل بـ with، والـ Resource لا يطلق استعلامات جديدة.' }]
  },

  'api-errors-limits': {
    what: ['ثلاث ركائز لـ API إنتاجي: الإصدارات (Versioning) لتغيير الـ API دون كسر العملاء، تحديد المعدل (Rate Limiting) لحماية الخادم، ومعالجة أخطاء موحدة بصيغة JSON ثابتة.'],
    why: ['تطبيقات الموبايل القديمة تبقى مستخدمة لسنوات؛ والعملاء يحتاجون أخطاء قابلة للبرمجة لا صفحات HTML.'],
    problem: ['خطأ 500 يعيد صفحة HTML لتطبيق موبايل، أو تغيير حقل يكسر النسخ القديمة.'],
    internals: ['Versioning بالمسار (/api/v1) هو الأبسط والأوضح. Laravel يعيد أخطاء JSON تلقائيًا عندما يرسل العميل Accept: application/json.', 'في Laravel 11/12 تُخصص الأخطاء في bootstrap/app.php عبر withExceptions: render() و shouldRenderJsonWhen().', 'RateLimiter::for(\'api\') يعرّف الحدود، و throttle:api على المسارات. الاستجابة 429 مع Retry-After.'],
    whereFits: 'bootstrap/app.php و AppServiceProvider و routes/api.php.',
    realWorld: 'API عيادات: 60 طلبًا/دقيقة للمستخدم، 10 للحجز، وأخطاء بصيغة {"message", "code", "errors"}.',
    code: [{
      path: 'bootstrap/app.php', lang: 'php', responsibility: 'JSON دائمًا لمسارات api وصيغة 404 موحدة',
      code: `use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpKernel\\Exception\\NotFoundHttpException;

->withExceptions(function (Exceptions $exceptions) {
    $exceptions->shouldRenderJsonWhen(
        fn (Request $request, Throwable $e) => $request->is('api/*') || $request->expectsJson()
    );

    $exceptions->render(function (NotFoundHttpException $e, Request $request) {
        if ($request->is('api/*')) {
            return response()->json([
                'message' => 'المورد غير موجود.',
                'code' => 'not_found',
            ], 404);
        }
    });
})`,
      notes: [{ lines: '5-7', text: 'أي خطأ تحت /api يُعاد JSON حتى لو نسي العميل رأس Accept.' }, { lines: '9-16', text: 'تخصيص 404 (يشمل ModelNotFound من Route Model Binding). إرجاع null يعني استخدام العرض الافتراضي.' }]
    }, {
      path: 'app/Providers/AppServiceProvider.php', lang: 'php', responsibility: 'حدود متعددة',
      code: `use Illuminate\\Cache\\RateLimiting\\Limit;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\RateLimiter;

public function boot(): void
{
    RateLimiter::for('api', fn (Request $request) =>
        Limit::perMinute(60)->by($request->user()?->id ?: $request->ip()));

    RateLimiter::for('bookings', fn (Request $request) => [
        Limit::perMinute(10)->by('u:'.$request->user()?->id),
        Limit::perDay(50)->by('u:'.$request->user()?->id),
    ]);
}`,
      notes: [{ lines: '7-8', text: 'حد لكل مستخدم مصادَق، أو لكل IP للزوار.' }, { lines: '10-13', text: 'حدان معًا: دقيقة ويوم.' }]
    }, {
      path: 'routes/api.php', lang: 'php', responsibility: 'تطبيق الحدود',
      code: `Route::prefix('v1')->middleware(['auth:sanctum', 'throttle:api'])->group(function () {
    Route::post('appointments', [AppointmentController::class, 'store'])->middleware('throttle:bookings');
});`
    }],
    flow: ['طلب ← throttle يزيد العداد في الكاش ← تجاوز ← 429 + Retry-After.', 'استثناء ← shouldRenderJsonWhen ← render مخصص أو JSON افتراضي.'],
    expected: '{"message":"المورد غير موجود.","code":"not_found"} مع 404، و 429 بعد تجاوز الحد.',
    mistakes: [{ wrong: 'APP_DEBUG=true في الإنتاج.', fix: 'يكشف stack traces وأسرارًا في JSON.' }, { wrong: 'حد بالـ IP فقط لعملاء خلف NAT.', fix: 'الحد بالمستخدم أو مفتاح API.' }],
    security: ['لا تعِد رسائل استثناءات داخلية للعميل.', 'Rate limiting على تسجيل الدخول وإعادة تعيين كلمة المرور خاصة.'],
    performance: ['محدد المعدل يستخدم Cache؛ Redis أفضل في الخوادم المتعددة.'],
    exercise: { task: 'أضف مجموعة /api/v2 تعيد doctors مع حقل جديد rating دون تغيير v1.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'أي رمز HTTP يعيده Laravel عند تجاوز throttle؟', options: ['403', '422', '429', '503'], answer: 2, explanation: '429 Too Many Requests مع رأس Retry-After.' }]
  },

  'services-actions': {
    what: ['Fat Controller: Controller يحتوي منطق العمل كله. Thin Controller: يستقبل الطلب ويفوض المنطق لـ Service أو Action ويعيد الاستجابة.', 'Service Class: مجموعة عمليات مترابطة لمجال (InvoiceService). Action Class: عملية واحدة بدالة handle/execute (CreateInvoiceAction).'],
    why: ['نفس المنطق يُستدعى من Controller و Livewire و API و Command و Job — وضعه في Controller يعني تكراره.'],
    problem: ['store() بـ 150 سطرًا: تحقق، حسابات ضريبة، مخزون، بريد، PDF، سجل نشاط.'],
    internals: ['الـ Action يُحقن عبر الحاوية فيأخذ اعتمادياته تلقائيًا. يمكن استدعاؤه من أي مكان: app(CreateInvoiceAction::class)->handle(...).', 'متى لا تستخدمها: CRUD بسيط (Model::create($validated)) لا يحتاج طبقة إضافية. أضف الطبقة عندما يوجد منطق حقيقي أو إعادة استخدام.'],
    whereFits: 'app/Actions و app/Services.',
    realWorld: 'إصدار فاتورة من شاشة Livewire ومن API الموبايل ومن أمر مجدول للاشتراكات — بنفس الـ Action.',
    code: [{
      path: 'app/Actions/Invoices/IssueInvoiceAction.php', lang: 'php', responsibility: 'عملية عمل واحدة كاملة',
      code: `<?php

namespace App\\Actions\\Invoices;

use App\\Events\\InvoiceIssued;
use App\\Models\\Invoice;
use App\\Services\\TaxCalculator;
use Illuminate\\Support\\Facades\\DB;

class IssueInvoiceAction
{
    public function __construct(private TaxCalculator $tax) {}

    public function handle(Invoice $invoice): Invoice
    {
        if ($invoice->status !== 'draft') {
            throw new \\DomainException('Only draft invoices can be issued.');
        }

        return DB::transaction(function () use ($invoice) {
            $subtotal = $invoice->items()->sum(DB::raw('quantity * unit_price'));
            $invoice->forceFill([
                'subtotal' => $subtotal,
                'tax' => $this->tax->for($subtotal, $invoice->customer),
                'number' => Invoice::nextNumber(),
                'status' => 'issued',
                'issued_at' => now(),
            ])->save();

            InvoiceIssued::dispatch($invoice);

            return $invoice;
        });
    }
}`,
      notes: [{ lines: '12', text: 'اعتمادية تُحقن تلقائيًا.' }, { lines: '16-18', text: 'قاعدة عمل تحمي من الإصدار المكرر.' }, { lines: '22', text: 'forceFill لحقول محمية من Mass Assignment لأنها تُحدد هنا فقط.' }, { lines: '30', text: 'حدث لفصل الآثار الجانبية (بريد، PDF) عن العملية الأساسية. اجعله ShouldDispatchAfterCommit.' }]
    }, {
      path: 'app/Http/Controllers/InvoiceController.php', lang: 'php', responsibility: 'Controller رفيع',
      code: `public function issue(Invoice $invoice, IssueInvoiceAction $action)
{
    Gate::authorize('issue', $invoice);
    $action->handle($invoice);

    return redirect()->route('invoices.show', $invoice)->with('status', 'تم إصدار الفاتورة');
}`,
      notes: [{ lines: '1', text: 'الـ Action يُحقن في الدالة مباشرة.' }]
    }],
    flow: ['Controller/Livewire/Command ← IssueInvoiceAction::handle ← قاعدة العمل ← معاملة ← حدث.'],
    mistakes: [{ wrong: 'Service بـ 40 دالة غير مترابطة (God Service).', fix: 'قسّمها لـ Actions أو Services أصغر لكل مجال.' }, { wrong: 'تمرير Request إلى Service.', fix: 'مرر بيانات مُتحقق منها (مصفوفة أو DTO) حتى يعمل من الـ CLI والطوابير أيضًا.' }],
    security: ['التفويض في طبقة الدخول (Controller/Livewire)، وقواعد العمل الحرجة (حالة الفاتورة) داخل الـ Action.'],
    performance: ['لا تكلفة تذكر؛ الفائدة في قابلية الاختبار وإعادة الاستخدام.'],
    exercise: { task: 'أعد هيكلة Controller store() طويل لديك إلى FormRequest + Action + Event، واكتب اختبارًا للـ Action وحده.' },
    quiz: [{ id: 'q1', type: 'scenario', question: 'تطبيق CRUD بسيط لـ "تصنيفات" بحقلين. هل تضيف Service و Repository؟', options: ['نعم دائمًا', 'غالبًا لا؛ Controller + FormRequest كافيان حتى يظهر منطق حقيقي', 'Repository فقط', 'Service فقط'], answer: 1, explanation: 'الطبقات بلا منطق تضيف تعقيدًا بدون فائدة؛ أضفها عند الحاجة.' }]
  },

  'repository-dto': {
    what: ['Repository Pattern يغلّف الوصول للبيانات خلف واجهة (OrderRepository::findPaidForCustomer). DTO (Data Transfer Object) كائن بسيط مكتوب الأنواع ينقل البيانات بين الطبقات بدل المصفوفات.'],
    why: ['DTO يعطي أنواعًا واضحة واكتمالًا تلقائيًا ويمنع أخطاء مفاتيح المصفوفات. Repository مفيد عند وجود مصادر بيانات متعددة أو استعلامات معقدة يعاد استخدامها.'],
    problem: ['مصفوفات $data[\'customer_id\'] تنتشر بلا توثيق. واستعلامات معقدة مكررة.'],
    internals: ['تحذير مهم: Eloquent نفسه تطبيق لنمط Active Record ويوفر Scopes؛ Repository فوق Eloquent يضيف طبقة غالبًا بلا فائدة في تطبيقات Laravel العادية ويقيّد ميزات Eloquent. استخدمه عند الحاجة لعزل مصدر البيانات فعلًا (API خارجي، تخزين متعدد) أو لاستعلامات تقارير معقدة.', 'DTO بـ readonly class (PHP 8.2) ومُنشئ مسمّى fromRequest أو fromArray.'],
    whereFits: 'app/Data للـ DTOs، و app/Repositories عند الحاجة.',
    realWorld: 'DTO لإنشاء موعد يُبنى من طلب API أو من Livewire أو من استيراد CSV.',
    code: [{
      path: 'app/Data/BookAppointmentData.php', lang: 'php', responsibility: 'DTO غير قابل للتعديل',
      code: `<?php

namespace App\\Data;

use App\\Http\\Requests\\BookAppointmentRequest;
use Illuminate\\Support\\Carbon;

final readonly class BookAppointmentData
{
    public function __construct(
        public int $doctorId,
        public int $patientId,
        public Carbon $startsAt,
        public ?string $reason = null,
    ) {}

    public static function fromRequest(BookAppointmentRequest $request): self
    {
        return new self(
            doctorId: $request->integer('doctor_id'),
            patientId: $request->user()->patient->id,
            startsAt: Carbon::parse($request->validated('starts_at')),
            reason: $request->validated('reason'),
        );
    }
}`,
      notes: [{ lines: '8', text: 'readonly class (PHP 8.2+): كل الخصائص readonly.' }, { lines: '17-25', text: 'المصنع يحوّل الطلب المتحقق منه إلى كائن مكتوب.' }]
    }, {
      path: 'app/Actions/Appointments/BookAppointmentAction.php', lang: 'php', responsibility: 'يستقبل DTO لا Request',
      code: `<?php

namespace App\\Actions\\Appointments;

use App\\Data\\BookAppointmentData;
use App\\Models\\Appointment;

class BookAppointmentAction
{
    public function handle(BookAppointmentData $data): Appointment
    {
        return Appointment::create([
            'doctor_id' => $data->doctorId,
            'patient_id' => $data->patientId,
            'starts_at' => $data->startsAt,
            'ends_at' => $data->startsAt->copy()->addMinutes(30),
            'reason' => $data->reason,
        ]);
    }
}`,
      notes: [{ lines: '10', text: 'يعمل من Controller أو Command أو Job لأنه لا يعرف شيئًا عن HTTP.' }]
    }],
    flow: ['Request متحقق ← BookAppointmentData::fromRequest ← Action::handle($dto).'],
    mistakes: [{ wrong: 'Repository يكرر دوال Eloquent (find, all, create) فقط.', fix: 'إن لم يضف قيمة، احذفه واستخدم Eloquent + Scopes.' }, { wrong: 'DTO قابل للتعديل يُمرر ويتغير في الطريق.', fix: 'readonly.' }],
    security: ['DTO يُبنى فقط من بيانات validated().'],
    performance: ['DTOs رخيصة. spatie/laravel-data يوفر DTO مع تحقق وتحويل إن احتجت المزيد.'],
    exercise: { task: 'حوّل مصفوفة $data في Action لديك إلى DTO readonly مع fromArray().' },
    quiz: [{ id: 'q1', type: 'tf', question: 'Repository Pattern ضروري في كل مشروع Laravel.', options: ['صح', 'خطأ'], answer: 1, explanation: 'Eloquent يغطي معظم الحالات؛ Repository مفيد في حالات محددة فقط.' }]
  },

  'events-listeners': {
    what: ['الحدث (Event) إعلان أن شيئًا حدث (OrderPlaced). المستمعون (Listeners) يتفاعلون معه: إرسال بريد، تحديث مخزون، تسجيل نشاط. الإشعارات (Notifications) ترسل رسالة واحدة عبر قنوات متعددة (mail, database, SMS, Slack).'],
    why: ['فصل العملية الأساسية عن آثارها الجانبية: إضافة "إرسال إشعار Slack" لا تتطلب تعديل كود الطلب.'],
    problem: ['دالة placeOrder تستدعي 7 خدمات مختلفة وتفشل كلها إن تعطل البريد.'],
    internals: ['Laravel 11+ يكتشف المستمعين تلقائيًا من app/Listeners عبر نوع الحدث في handle(). ShouldQueue على المستمع يجعله يعمل في الطابور.', 'ShouldDispatchAfterCommit على الحدث يؤجل إرساله حتى التزام المعاملة.', 'Notification::send أو $user->notify() مع via() لتحديد القنوات.'],
    whereFits: 'app/Events و app/Listeners و app/Notifications.',
    interactiveDiagram: 'events-listeners',
    realWorld: 'عند طلب جديد: بريد للعميل، إشعار للمسؤول في لوحة التحكم، وخصم المخزون.',
    code: [{
      path: 'app/Events/OrderPlaced.php', lang: 'php', responsibility: 'الحدث',
      code: `<?php

namespace App\\Events;

use App\\Models\\Order;
use Illuminate\\Contracts\\Events\\ShouldDispatchAfterCommit;
use Illuminate\\Foundation\\Events\\Dispatchable;
use Illuminate\\Queue\\SerializesModels;

class OrderPlaced implements ShouldDispatchAfterCommit
{
    use Dispatchable, SerializesModels;

    public function __construct(public Order $order) {}
}`,
      notes: [{ lines: '10', text: 'لن يُطلق إلا بعد COMMIT إن أُرسل داخل معاملة.' }, { lines: '12', text: 'SerializesModels يخزن معرّف الـ Model فقط عند الطابور.' }]
    }, {
      path: 'app/Listeners/SendOrderConfirmation.php', lang: 'php', responsibility: 'مستمع في الطابور',
      code: `<?php

namespace App\\Listeners;

use App\\Events\\OrderPlaced;
use App\\Notifications\\OrderConfirmed;
use Illuminate\\Contracts\\Queue\\ShouldQueue;

class SendOrderConfirmation implements ShouldQueue
{
    public int $tries = 3;

    public function handle(OrderPlaced $event): void
    {
        $event->order->customer->notify(new OrderConfirmed($event->order));
    }
}`,
      notes: [{ lines: '9', text: 'يعمل في الخلفية؛ فشل البريد لا يؤثر على الطلب.' }, { lines: '13', text: 'نوع المعامل هو ما يربط المستمع بالحدث (Auto-discovery).' }]
    }, {
      path: 'app/Notifications/OrderConfirmed.php', lang: 'php', responsibility: 'إشعار متعدد القنوات',
      code: `<?php

namespace App\\Notifications;

use App\\Models\\Order;
use Illuminate\\Bus\\Queueable;
use Illuminate\\Notifications\\Messages\\MailMessage;
use Illuminate\\Notifications\\Notification;

class OrderConfirmed extends Notification
{
    use Queueable;

    public function __construct(public Order $order) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject("تأكيد الطلب {$this->order->reference}")
            ->greeting("مرحبًا {$notifiable->name}")
            ->line('تم استلام طلبك بنجاح.')
            ->action('عرض الطلب', route('orders.show', $this->order));
    }

    public function toArray(object $notifiable): array
    {
        return ['order_id' => $this->order->id, 'reference' => $this->order->reference];
    }
}`,
      notes: [{ lines: '16-19', text: 'القنوات. database يتطلب جدول notifications (php artisan make:notifications-table).' }, { lines: '30-33', text: 'البيانات المخزنة لقناة database.' }]
    }],
    flow: ['OrderPlaced::dispatch($order) داخل معاملة ← ينتظر COMMIT ← المستمعون ← SendOrderConfirmation يُرسل للطابور ← Worker ← notify ← بريد + سجل.'],
    mistakes: [{ wrong: 'مستمع متزامن يرسل بريدًا ببطء.', fix: 'ShouldQueue.' }, { wrong: 'أحداث لكل شيء حتى يصعب تتبع التدفق.', fix: 'استخدمها للآثار الجانبية فقط، لا للمنطق الأساسي.' }],
    security: ['لا تضع بيانات حساسة في بيانات إشعار database (تُعرض في الواجهة).'],
    performance: ['المستمعون في الطابور يحررون الطلب فورًا.'],
    exercise: { task: 'أضف مستمع ReserveInventory متزامنًا (لا ShouldQueue) لأن المخزون جزء أساسي، وناقش: هل يجب أن يكون حدثًا أصلًا؟' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'كيف يعرف Laravel 12 أن SendOrderConfirmation يستمع لـ OrderPlaced؟', options: ['من EventServiceProvider فقط', 'من نوع المعامل في handle() عبر الاكتشاف التلقائي', 'من اسم الملف', 'لا يعرف'], answer: 1, explanation: 'Event discovery يفحص app/Listeners ويقرأ أنواع معاملات handle.' }]
  },

  'jobs-workers': {
    what: ['المعالجة المتزامنة: كل العمل داخل الطلب والمستخدم ينتظر. غير المتزامنة: يوضع العمل كـ Job في طابور (Queue) وينفذه Worker في الخلفية. المشغلات (Drivers): database, redis, sqs, beanstalkd، و sync للتنفيذ الفوري (تطوير).'],
    why: ['إرسال بريد (2s) + توليد PDF (3s) داخل الطلب = 5 ثوانٍ انتظار ومهلة محتملة.'],
    problem: ['طلبات بطيئة وأخطاء Timeout، وفشل كامل للعملية إن تعطل مزود البريد.'],
    internals: ['dispatch() يسلسل الـ Job (مع SerializesModels: معرّف الـ Model فقط) ويضعه في الطابور. php artisan queue:work يسحب الـ Jobs وينفذ handle().', '$tries عدد المحاولات، $backoff ثوانٍ بين المحاولات (مصفوفة = تصاعدي)، $timeout أقصى مدة. بعد استنفاد المحاولات يُسجل في failed_jobs ويُستدعى failed().', 'Workers عمليات طويلة: بعد نشر كود جديد يجب queue:restart. في الإنتاج يُشغلها Supervisor أو Horizon.'],
    whereFits: 'app/Jobs، و config/queue.php، و QUEUE_CONNECTION في .env.',
    realWorld: 'نظام طلبات: GenerateInvoicePdf و SyncOrderToErp في الخلفية.',
    interactiveDiagram: 'queue-processing',
    code: [{
      path: 'app/Jobs/GenerateInvoicePdf.php', lang: 'php', responsibility: 'Job مع إعادة محاولة',
      code: `<?php

namespace App\\Jobs;

use App\\Models\\Invoice;
use App\\Services\\Pdf\\InvoicePdfRenderer;
use Illuminate\\Contracts\\Queue\\ShouldQueue;
use Illuminate\\Foundation\\Queue\\Queueable;
use Illuminate\\Support\\Facades\\Log;
use Illuminate\\Support\\Facades\\Storage;
use Throwable;

class GenerateInvoicePdf implements ShouldQueue
{
    use Queueable;

    public int $tries = 4;
    public array $backoff = [10, 60, 300];
    public int $timeout = 120;

    public function __construct(public Invoice $invoice) {}

    public function handle(InvoicePdfRenderer $renderer): void
    {
        if ($this->invoice->pdf_path) {
            return; // idempotent: already generated
        }

        $path = "invoices/{$this->invoice->number}.pdf";
        Storage::disk('local')->put($path, $renderer->render($this->invoice));
        $this->invoice->update(['pdf_path' => $path]);
    }

    public function failed(?Throwable $exception): void
    {
        Log::error('Invoice PDF failed', ['invoice' => $this->invoice->id, 'error' => $exception?->getMessage()]);
    }
}`,
      notes: [{ lines: '15', text: 'Queueable من Illuminate\\Foundation\\Queue (Laravel 11+) يجمع Dispatchable و InteractsWithQueue و SerializesModels.' }, { lines: '17-19', text: '4 محاولات، انتظار 10s ثم 60s ثم 300s، ومهلة 120s.' }, { lines: '23', text: 'اعتماديات handle تُحقن من الحاوية.' }, { lines: '25-27', text: 'Idempotency: إعادة التشغيل لا تكرر العمل.' }, { lines: '34-37', text: 'يُستدعى بعد فشل كل المحاولات.' }]
    }, {
      path: 'terminal', lang: 'bash', responsibility: 'التشغيل والمراقبة',
      code: `php artisan make:job GenerateInvoicePdf
php artisan queue:work --queue=high,default --tries=3 --max-time=3600
php artisan queue:failed            # list failed jobs
php artisan queue:retry all         # retry them
php artisan queue:restart           # after each deploy`,
      notes: [{ lines: '2', text: 'أولويات الطوابير: high أولًا. --max-time يعيد تشغيل العامل دوريًا لتجنب تسرب الذاكرة.' }]
    }],
    flow: ['GenerateInvoicePdf::dispatch($invoice) ← سجل في jobs (database) أو Redis.', 'Worker يسحب ← يعيد جلب Invoice ← handle ← نجاح: حذف من الطابور.', 'فشل ← انتظار backoff ← إعادة ← بعد 4: failed_jobs + failed().'],
    mistakes: [{ wrong: 'QUEUE_CONNECTION=sync في الإنتاج.', fix: 'sync ينفذ فورًا داخل الطلب — لا فائدة من الطابور.' }, { wrong: 'نسيان queue:restart بعد النشر.', fix: 'العمال يبقون على الكود القديم في الذاكرة.' }, { wrong: 'تمرير كائنات ضخمة للـ Job.', fix: 'مرر Models (تُخزن كمعرّفات) أو معرّفات.' }],
    security: ['البيانات المسلسلة في الطابور قد تحتوي معلومات؛ استخدم ShouldBeEncrypted للحساسة.'],
    performance: ['Redis أسرع من database للطوابير الكثيفة.', 'قسّم الطوابير حسب الأولوية والمدة.'],
    exercise: { task: 'أنشئ SyncOrderToErp مع backoff تصاعدي و failed() يرسل إشعارًا للمسؤول.', challenge: 'job-idempotent' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ماذا يعني public array $backoff = [10, 60, 300]؟', options: ['3 طوابير', 'الانتظار 10s قبل المحاولة الثانية، 60s قبل الثالثة، 300s قبل الرابعة وما بعدها', 'مهلة التنفيذ', 'عدد العمال'], answer: 1, explanation: 'Exponential-ish backoff يعطي الخدمة الخارجية وقتًا للتعافي.' },
      { id: 'q2', type: 'scenario', question: 'بعد نشر إصلاح، ما زال الـ Job يتصرف بالكود القديم. السبب؟', options: ['الكاش', 'العمال لم يُعاد تشغيلهم (queue:restart)', 'Composer', 'Redis'], answer: 1, explanation: 'العامل عملية PHP طويلة تحمّل الكود مرة واحدة.' }
    ]
  },

  'batching-chaining': {
    what: ['Chaining: تنفيذ Jobs بالتسلسل، كل واحد بعد نجاح السابق. Batching: تنفيذ مجموعة Jobs بالتوازي مع تتبع التقدم وردود فعل عند الانتهاء أو الفشل. Unique Jobs: منع تكرار نفس الـ Job في الطابور. Job Middleware: RateLimited و WithoutOverlapping.'],
    why: ['استيراد 10,000 منتج على دفعات مع شريط تقدم، أو سلسلة: تحصيل الدفع ← توليد الفاتورة ← الإرسال.'],
    problem: ['Job واحد عملاق يفشل في المنتصف ويبدأ من الصفر، أو تكرار Job المزامنة 50 مرة عند الضغط المتكرر.'],
    internals: ['Bus::chain([...])->dispatch(): إن فشل Job تتوقف السلسلة. Bus::batch([...])->then()->catch()->finally()->dispatch(): يتطلب جدول job_batches (php artisan make:queue-batches-table) و trait Batchable في الـ Jobs.', 'ShouldBeUnique مع uniqueId() و $uniqueFor يقفل باستخدام Cache حتى يُعالج الـ Job.'],
    whereFits: 'الاستيراد/التصدير، سير العمل متعدد المراحل، التكامل مع أنظمة خارجية.',
    realWorld: 'استيراد ملف منتجات: تقسيمه لدفعات 500 صف، وعرض النسبة في Livewire عبر wire:poll.',
    code: [{
      path: 'app/Jobs/ImportProductsChunk.php', lang: 'php', responsibility: 'Job ضمن دفعة',
      code: `<?php

namespace App\\Jobs;

use App\\Models\\Product;
use Illuminate\\Bus\\Batchable;
use Illuminate\\Contracts\\Queue\\ShouldQueue;
use Illuminate\\Foundation\\Queue\\Queueable;

class ImportProductsChunk implements ShouldQueue
{
    use Batchable, Queueable;

    /** @param array<int, array{sku:string,name:string,price:float}> $rows */
    public function __construct(public array $rows) {}

    public function handle(): void
    {
        if ($this->batch()?->cancelled()) {
            return;
        }

        Product::upsert($this->rows, uniqueBy: ['sku'], update: ['name', 'price']);
    }
}`,
      notes: [{ lines: '12', text: 'Batchable يعطي $this->batch().' }, { lines: '19-21', text: 'احترام إلغاء الدفعة.' }, { lines: '23', text: 'upsert: إدراج أو تحديث بالجملة باستعلام واحد — Idempotent بطبيعته.' }]
    }, {
      path: 'app/Actions/Imports/StartProductImport.php', lang: 'php', responsibility: 'إنشاء الدفعة والسلسلة',
      code: `<?php

namespace App\\Actions\\Imports;

use App\\Jobs\\ImportProductsChunk;
use App\\Models\\Import;
use App\\Notifications\\ImportFinished;
use Illuminate\\Bus\\Batch;
use Illuminate\\Support\\Facades\\Bus;
use Throwable;

class StartProductImport
{
    public function handle(Import $import, array $rows): Batch
    {
        $jobs = collect($rows)->chunk(500)
            ->map(fn ($chunk) => new ImportProductsChunk($chunk->values()->all()))
            ->all();

        return Bus::batch($jobs)
            ->name("products-import-{$import->id}")
            ->allowFailures()
            ->then(fn (Batch $batch) => $import->update(['status' => 'done']))
            ->catch(fn (Batch $batch, Throwable $e) => $import->update(['status' => 'has_errors']))
            ->finally(fn (Batch $batch) => $import->user->notify(new ImportFinished($import)))
            ->onQueue('imports')
            ->dispatch();
    }
}

// Chain example:
// Bus::chain([new ChargePayment($order), new GenerateInvoicePdf($invoice), new EmailInvoice($invoice)])->dispatch();`,
      notes: [{ lines: '16-18', text: 'تقسيم إلى Jobs كل منها 500 صف.' }, { lines: '22', text: 'فشل Job لا يلغي الدفعة كلها.' }, { lines: '23-25', text: 'ردود الفعل. انتبه: هذه Closures تُسلسل؛ لا تستخدم $this داخلها.' }, { lines: '27', text: 'يعيد Batch؛ احفظ $batch->id لعرض التقدم: Bus::findBatch($id)->progress().' }]
    }, {
      path: 'app/Jobs/SyncCustomerToCrm.php', lang: 'php', responsibility: 'Unique + Middleware',
      code: `<?php

namespace App\\Jobs;

use App\\Models\\Customer;
use Illuminate\\Contracts\\Queue\\ShouldBeUnique;
use Illuminate\\Contracts\\Queue\\ShouldQueue;
use Illuminate\\Foundation\\Queue\\Queueable;
use Illuminate\\Queue\\Middleware\\RateLimited;

class SyncCustomerToCrm implements ShouldQueue, ShouldBeUnique
{
    use Queueable;

    public int $uniqueFor = 300;

    public function __construct(public Customer $customer) {}

    public function uniqueId(): string
    {
        return (string) $this->customer->id;
    }

    public function middleware(): array
    {
        return [new RateLimited('crm-api')];
    }

    public function handle(): void
    {
        // call external CRM API...
    }
}`,
      notes: [{ lines: '11', text: 'لا يُضاف Job ثانٍ لنفس العميل ما دام الأول في الطابور.' }, { lines: '15', text: 'مدة القفل القصوى بالثواني.' }, { lines: '24-27', text: 'RateLimited يستخدم RateLimiter::for(\'crm-api\') المعرّف في AppServiceProvider.' }]
    }],
    flow: ['20,000 صف ← 40 Job ← تنفيذ متوازٍ بعدة عمال ← تحديث التقدم ← then/catch ← finally.'],
    mistakes: [{ wrong: 'استخدام batch بدون جدول job_batches.', fix: 'php artisan make:queue-batches-table ثم migrate.' }, { wrong: '$this داخل closures الدفعة.', fix: 'تُسلسل الـ closures؛ مرّر المتغيرات عبر use.' }],
    security: ['حد أعلى لحجم ملفات الاستيراد وتحقق من كل صف.'],
    performance: ['upsert بالجملة أسرع بمراتب من create لكل صف.', 'طابور مستقل للاستيراد حتى لا يؤخر الإشعارات.'],
    exercise: { task: 'اعرض تقدم الاستيراد في مكوّن Livewire بـ wire:poll.2s يقرأ Bus::findBatch($batchId)->progress().' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'الفرق بين Chain و Batch؟', options: ['لا فرق', 'Chain تسلسلي ويتوقف عند الفشل؛ Batch متوازٍ مع تتبع التقدم وردود فعل', 'Batch للبريد فقط', 'Chain يتطلب Redis'], answer: 1, explanation: 'اختر Chain للمراحل المعتمدة على بعضها، و Batch للأعمال المستقلة الكثيرة.' }]
  },

  'pest-feature': {
    what: ['Pest إطار اختبار مبني على PHPUnit بصياغة مختصرة (it/test/expect). اختبار الوحدة (Unit) يختبر كلاسًا معزولًا. اختبار الميزة (Feature) يختبر مسارًا كاملًا: HTTP ← Middleware ← Controller ← قاعدة البيانات.'],
    why: ['التأكد أن التعديلات لا تكسر الميزات الموجودة، وتوثيق السلوك المتوقع بكود قابل للتشغيل.'],
    problem: ['خوف من تعديل الكود القديم لأن لا أحد يعرف ما الذي سينكسر.'],
    internals: ['tests/Pest.php يربط الاختبارات بـ TestCase و RefreshDatabase. Laravel 12 يتيح اختيار Pest عند إنشاء المشروع.', 'Pest 4 يتطلب PHP 8.3+ ويعمل على PHPUnit 12؛ مع PHP 8.2 استخدم Pest 3.', 'HTTP testing: $this->get/post/json() مع assertStatus و assertJson و assertRedirect و assertSessionHasErrors، وقاعدة البيانات: assertDatabaseHas و assertDatabaseCount.'],
    whereFits: 'tests/Feature و tests/Unit، تُشغل بـ php artisan test أو ./vendor/bin/pest.',
    realWorld: 'اختبارات Checkout: نجاح الشراء، رفض المخزون الناقص، منع غير المسجلين.',
    code: [{
      path: 'tests/Pest.php', lang: 'php', responsibility: 'إعداد Pest',
      code: `<?php

pest()->extend(Tests\\TestCase::class)
    ->use(Illuminate\\Foundation\\Testing\\RefreshDatabase::class)
    ->in('Feature');`,
      notes: [{ lines: '3-5', text: 'كل اختبارات Feature تستخدم TestCase وقاعدة بيانات نظيفة لكل اختبار (صيغة Pest 3+).' }]
    }, {
      path: 'tests/Feature/CheckoutTest.php', lang: 'php', responsibility: 'اختبارات ميزة الشراء',
      code: `<?php

use App\\Models\\Product;
use App\\Models\\User;

it('places an order and decrements stock', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 5, 'price' => 100]);

    $this->actingAs($user)
        ->post(route('checkout.store'), ['items' => [$product->id => 2]])
        ->assertRedirect();

    expect($product->fresh()->stock)->toBe(3);
    $this->assertDatabaseHas('orders', ['user_id' => $user->id, 'total' => 200]);
});

it('rejects quantities above stock', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 1]);

    $this->actingAs($user)
        ->post(route('checkout.store'), ['items' => [$product->id => 3]])
        ->assertSessionHasErrors();

    $this->assertDatabaseCount('orders', 0);
    expect($product->fresh()->stock)->toBe(1);
});

it('requires authentication', function () {
    $this->post(route('checkout.store'), [])->assertRedirect(route('login'));
});`,
      notes: [{ lines: '7-8', text: 'Factories تنشئ بيانات واقعية سريعًا.' }, { lines: '14', text: 'fresh() يعيد قراءة السجل من قاعدة البيانات.' }, { lines: '26-27', text: 'التحقق من عدم حدوث آثار جانبية عند الفشل (المعاملة تراجعت).' }]
    }],
    flow: ['RefreshDatabase يجهز المخطط ويغلف كل اختبار بمعاملة.', 'actingAs ← post ← المسار الكامل ← التأكيدات.'],
    expected: 'php artisan test ← Tests: 3 passed.',
    mistakes: [{ wrong: 'اختبارات تعتمد على بيانات من اختبار سابق.', fix: 'كل اختبار مستقل وينشئ بياناته.' }, { wrong: 'اختبار التنفيذ الداخلي بدل السلوك.', fix: 'اختبر المدخلات والمخرجات والآثار الملحوظة.' }],
    security: ['اكتب اختبارات للحالات المرفوضة (تفويض، تحقق) — هي التي تحمي من الثغرات المستقبلية.'],
    performance: ['php artisan test --parallel لتشغيل متوازٍ.'],
    exercise: { task: 'اكتب اختبارًا يتحقق أن موظفًا من شركة أخرى يحصل على 404 عند فتح فاتورة لا تخصه.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'ماذا يفعل RefreshDatabase؟', options: ['يحذف قاعدة الإنتاج', 'يجهز مخطط قاعدة اختبار ويعيدها لحالة نظيفة لكل اختبار', 'يسرع الاستعلامات', 'ينشئ بيانات وهمية'], answer: 1, explanation: 'يشغل Migrations مرة ثم يغلف كل اختبار بمعاملة يتراجع عنها.' }]
  },

  'fakes-mocking': {
    what: ['التزييف (Faking) يستبدل خدمات Laravel بنسخ تسجل ما حدث دون تنفيذه فعليًا: Mail::fake و Queue::fake و Event::fake و Notification::fake و Storage::fake و Http::fake. المحاكاة (Mocking) تستبدل كلاسك بكائن تحدد سلوكه وتتحقق من استدعاءاته.'],
    why: ['لا تريد إرسال بريد حقيقي أو دفع حقيقي أو طلبات لـ API خارجي أثناء الاختبار.'],
    problem: ['اختبارات بطيئة وغير مستقرة تعتمد على الشبكة، أو ترسل بريدًا للعملاء.'],
    internals: ['Fake يستبدل الخدمة في الحاوية خلف الـ Facade. التأكيدات: assertPushed, assertSent, assertDispatched, assertNothingSent.', 'Http::fake([\'api.crm.test/*\' => Http::response([...], 200)]) ثم Http::assertSent(fn ($request) => ...).', '$this->mock(Class::class, fn ($mock) => $mock->shouldReceive(\'x\')->once()->andReturn(...)).'],
    whereFits: 'اختبارات Feature و Unit.',
    realWorld: 'اختبار أن الطلب يرسل Job الفاتورة وإشعار العميل دون تنفيذهما.',
    code: [{
      path: 'tests/Feature/OrderSideEffectsTest.php', lang: 'php', responsibility: 'تزييف الطوابير والإشعارات و HTTP',
      code: `<?php

use App\\Jobs\\GenerateInvoicePdf;
use App\\Models\\Product;
use App\\Models\\User;
use App\\Notifications\\OrderConfirmed;
use Illuminate\\Http\\UploadedFile;
use Illuminate\\Support\\Facades\\Http;
use Illuminate\\Support\\Facades\\Notification;
use Illuminate\\Support\\Facades\\Queue;
use Illuminate\\Support\\Facades\\Storage;

it('queues the invoice and notifies the customer', function () {
    Queue::fake();
    Notification::fake();

    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 3]);

    $this->actingAs($user)->post(route('checkout.store'), ['items' => [$product->id => 1]]);

    Queue::assertPushed(GenerateInvoicePdf::class);
    Notification::assertSentTo($user, OrderConfirmed::class);
});

it('stores the uploaded avatar', function () {
    Storage::fake('public');
    $user = User::factory()->create();

    $this->actingAs($user)->post(route('profile.avatar'), [
        'avatar' => UploadedFile::fake()->image('me.jpg', 300, 300),
    ])->assertRedirect();

    Storage::disk('public')->assertExists($user->fresh()->avatar_path);
});

it('calls the CRM API with the customer email', function () {
    Http::fake(['crm.example.test/*' => Http::response(['id' => 'c_1'], 201)]);

    (new \\App\\Jobs\\SyncCustomerToCrm(\\App\\Models\\Customer::factory()->create(['email' => 'a@b.test'])))->handle();

    Http::assertSent(fn ($request) => $request['email'] === 'a@b.test');
});`,
      notes: [{ lines: '14-15', text: 'قبل تنفيذ الكود.' }, { lines: '22-23', text: 'التحقق من الإرسال دون تنفيذ.' }, { lines: '27', text: 'قرص في الذاكرة/مؤقت.' }, { lines: '31', text: 'صورة وهمية بأبعاد محددة (تتطلب امتداد GD).' }, { lines: '38', text: 'أي طلب لهذا النطاق يعيد الاستجابة المحددة.' }]
    }],
    flow: ['fake ← تنفيذ الكود ← تسجيل الاستدعاءات ← assert.'],
    mistakes: [{ wrong: 'Event::fake() ثم توقع تنفيذ Observers أو المستمعين.', fix: 'Event::fake يمنع كل المستمعين؛ استخدم Event::fake([OrderPlaced::class]) لأحداث محددة.' }, { wrong: 'Mock لكل شيء.', fix: 'زيّف الحدود الخارجية فقط (شبكة، بريد)؛ اختبر كودك الحقيقي.' }],
    security: ['Http::preventStrayRequests() يفشل الاختبار إن حاول الكود الاتصال بأي خدمة غير مزيفة.'],
    performance: ['التزييف يجعل الاختبارات سريعة ومستقرة.'],
    exercise: { task: 'اختبر أن SyncCustomerToCrm يرمي استثناء عند استجابة 500 من الـ API باستخدام Http::fake.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'كيف تتحقق أن Job أُرسل للطابور دون تنفيذه؟', options: ['Bus::run', 'Queue::fake() ثم Queue::assertPushed()', 'Job::test()', 'Mail::fake()'], answer: 1, explanation: 'Queue::fake يسجل الـ Jobs المرسلة بدل وضعها في الطابور.' }]
  },

  'static-analysis': {
    what: ['التحليل الساكن يكتشف الأخطاء دون تشغيل الكود: PHPStan يفحص الأنواع والاستدعاءات، و Larastan إضافة تجعله يفهم سحر Laravel (Eloquent, Facades). Laravel Pint منسّق كود يطبق أسلوبًا موحدًا (مبني على PHP-CS-Fixer).'],
    why: ['يكتشف استدعاء دالة غير موجودة، أو null غير متوقع، قبل أن يصل للإنتاج، ويوحّد شكل الكود في الفريق.'],
    problem: ['أخطاء "Call to a member function on null" تظهر للعملاء، ونقاشات مراجعة الكود حول المسافات.'],
    internals: ['PHPStan بمستويات 0–10 (المستويات العليا أصرم). baseline يسمح بتجاهل الأخطاء القديمة والبدء بمستوى أعلى للكود الجديد.', 'Pint يأتي مثبتًا مع مشاريع Laravel الجديدة: ./vendor/bin/pint، ويُضبط بـ pint.json (preset: laravel).'],
    whereFits: 'CI (GitHub Actions) ومحليًا قبل الـ commit.',
    realWorld: 'خط CI: Pint --test ← Larastan level 6 ← Pest — أي فشل يمنع الدمج.',
    code: [{
      path: 'terminal', lang: 'bash', responsibility: 'التثبيت والتشغيل',
      code: `composer require --dev larastan/larastan
./vendor/bin/phpstan analyse --memory-limit=1G
./vendor/bin/phpstan analyse --generate-baseline   # adopt in a legacy project
./vendor/bin/pint            # fix formatting
./vendor/bin/pint --test     # CI: fail if not formatted`
    }, {
      path: 'phpstan.neon', lang: 'text', responsibility: 'إعداد Larastan',
      code: `includes:
    - vendor/larastan/larastan/extension.neon
    - phpstan-baseline.neon

parameters:
    paths:
        - app/
    level: 6`,
      notes: [{ lines: '2', text: 'تفعيل فهم Laravel.' }, { lines: '8', text: 'ابدأ بمستوى معقول وارفعه تدريجيًا.' }]
    }, {
      path: '.github/workflows/quality.yml', lang: 'text', responsibility: 'خط جودة',
      code: `name: quality
on: [push, pull_request]
jobs:
  checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: shivammathur/setup-php@v2
        with: { php-version: '8.3' }
      - run: composer install --no-interaction --prefer-dist
      - run: ./vendor/bin/pint --test
      - run: ./vendor/bin/phpstan analyse --no-progress
      - run: php artisan test`
    }],
    flow: ['Push ← CI ← Pint ← PHPStan ← Tests ← نجاح أو فشل يمنع الدمج.'],
    mistakes: [{ wrong: 'البدء بـ level 9 في مشروع قديم.', fix: 'baseline + مستوى منخفض ثم الرفع تدريجيًا.' }, { wrong: 'تجاهل كل الأخطاء بـ @phpstan-ignore.', fix: 'أصلح الأنواع أو أضف PHPDoc صحيحًا.' }],
    security: ['composer audit في نفس خط CI لكشف الحزم ذات الثغرات.'],
    performance: ['تحليل app/ فقط، والتخزين المؤقت لنتائج PHPStan في CI.'],
    exercise: { task: 'شغّل Larastan على مشروعك بمستوى 5 مع baseline، ثم أصلح 5 أخطاء من الكود الجديد.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'لماذا Larastan بدل PHPStan وحده؟', options: ['أسرع', 'يفهم سحر Laravel (خصائص Eloquent، Facades، العلاقات) فيقلل الإنذارات الخاطئة', 'يصلح الكود تلقائيًا', 'لا فرق'], answer: 1, explanation: 'PHPStan وحده لا يعرف أن $user->posts علاقة تعيد Collection.' }]
  }
}
