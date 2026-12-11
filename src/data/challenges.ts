/**
 * Playground challenges. The browser does NOT execute PHP.
 * "Simulated run" = static pattern checks + the documented expected output.
 */
export interface Check { pattern: string; flags?: string; mustMatch: boolean; message: string }
export interface Challenge {
  id: string
  title: string
  topic: string
  lesson?: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  file: string
  task: string
  starter: string
  solution: string
  checks: Check[]
  expected: string
  lineNotes: { line: number; text: string }[]
  errors: { error: string; meaning: string }[]
  runLocally: string
}

export const challenges: Challenge[] = [
  {
    id: 'fix-n-plus-one', title: 'أصلح مشكلة N+1', topic: 'Eloquent', lesson: 'eager-loading', difficulty: 'beginner',
    file: 'app/Http/Controllers/PostController.php',
    task: 'الصفحة تعرض 20 مقالًا مع اسم الكاتب وعدد التعليقات، وتنفذ 41 استعلامًا. اجعلها 3 استعلامات.',
    starter: `<?php

public function index()
{
    $posts = Post::latest()->paginate(20);

    return view('posts.index', compact('posts'));
}

// posts/index.blade.php
// @foreach ($posts as $post)
//     {{ $post->author->name }} — {{ $post->comments->count() }} comments
// @endforeach`,
    solution: `<?php

public function index()
{
    $posts = Post::query()
        ->with('author:id,name')
        ->withCount('comments')
        ->latest()
        ->paginate(20);

    return view('posts.index', compact('posts'));
}

// posts/index.blade.php
// @foreach ($posts as $post)
//     {{ $post->author->name }} — {{ $post->comments_count }} comments
// @endforeach`,
    checks: [
      { pattern: "with\\(\\s*['\"]author", mustMatch: true, message: 'حمّل علاقة author مسبقًا بـ with().' },
      { pattern: "withCount\\(\\s*['\"]comments", mustMatch: true, message: 'استخدم withCount(\'comments\') بدل تحميل كل التعليقات.' },
      { pattern: 'comments->count\\(\\)', mustMatch: false, message: 'ما زال القالب يستخدم $post->comments->count() — استخدم comments_count.' },
    ],
    expected: `select * from posts order by created_at desc limit 20 offset 0      -- + count query for pagination
select id, name from users where id in (3, 7, 9, ...)
select post_id, count(*) ... (withCount subquery is part of the first query)

Total: 3 queries (was 41).`,
    lineNotes: [{ line: 6, text: 'with يجلب كل الكتّاب في استعلام واحد WHERE id IN (...).' }, { line: 7, text: 'withCount يضيف comments_count كاستعلام فرعي دون تحميل التعليقات.' }, { line: 17, text: 'استخدم الخاصية المحسوبة comments_count في القالب.' }],
    errors: [{ error: 'LazyLoadingViolationException', meaning: 'فعّلت Model::preventLazyLoading() ونسيت with() لعلاقة تُستخدم في القالب.' }, { error: 'Undefined property: comments_count', meaning: 'نسيت withCount في الاستعلام.' }],
    runLocally: 'ثبّت barryvdh/laravel-debugbar أو Telescope، وافتح الصفحة وراقب عدد الاستعلامات قبل وبعد.'
  },
  {
    id: 'lw-counter', title: 'عداد Livewire محمي من السالب', topic: 'Livewire', lesson: 'lw-what-is', difficulty: 'beginner',
    file: 'app/Livewire/Counter.php',
    task: 'أضف دالتي decrement() و resetCount()، ولا تسمح أن يصبح العدد أقل من صفر.',
    starter: `<?php

namespace App\\Livewire;

use Livewire\\Component;

class Counter extends Component
{
    public int $count = 0;

    public function increment(): void
    {
        $this->count++;
    }

    public function render()
    {
        return view('livewire.counter');
    }
}`,
    solution: `<?php

namespace App\\Livewire;

use Livewire\\Component;

class Counter extends Component
{
    public int $count = 0;

    public function increment(): void
    {
        $this->count++;
    }

    public function decrement(): void
    {
        $this->count = max(0, $this->count - 1);
    }

    public function resetCount(): void
    {
        $this->count = 0;
    }

    public function render()
    {
        return view('livewire.counter');
    }
}`,
    checks: [
      { pattern: 'public\\s+function\\s+decrement\\s*\\(', mustMatch: true, message: 'أضف دالة عامة decrement().' },
      { pattern: 'public\\s+function\\s+resetCount\\s*\\(', mustMatch: true, message: 'أضف دالة عامة resetCount() (الاسم reset محجوز في Livewire).' },
      { pattern: 'max\\s*\\(\\s*0|if\\s*\\(\\s*\\$this->count\\s*>\\s*0', mustMatch: true, message: 'امنع النزول تحت الصفر (max(0, ...) أو شرط).' },
    ],
    expected: 'count = 0 → decrement() → count = 0\ncount = 3 → decrement() → count = 2\nresetCount() → count = 0',
    lineNotes: [{ line: 18, text: 'max يضمن ألا تقل القيمة عن صفر.' }, { line: 21, text: 'لا تسمِّها reset(): Livewire\\Component يملك دالة reset() لإعادة الخصائص.' }],
    errors: [{ error: 'Cannot redeclare reset()', meaning: 'تعارض مع Component::reset() — اختر اسمًا آخر.' }, { error: 'Unable to call component method. Public method [decrement] not found', meaning: 'الدالة غير موجودة أو ليست public.' }],
    runLocally: 'php artisan make:livewire Counter ثم ضع <livewire:counter /> في صفحة وجرّب.'
  },
  {
    id: 'lw-authorize-action', title: 'احمِ فعل الحذف', topic: 'Livewire Security', lesson: 'lw-security', difficulty: 'intermediate',
    file: 'app/Livewire/Invoices/InvoiceTable.php',
    task: 'أي مستخدم مسجل يستطيع حذف أي فاتورة بتعديل المعرّف في الطلب. أصلح الفعل.',
    starter: `<?php

public function delete($id)
{
    Invoice::find($id)->delete();
}`,
    solution: `<?php

public function delete(int $id): void
{
    $invoice = Invoice::findOrFail($id);
    $this->authorize('delete', $invoice);
    $invoice->delete();
}`,
    checks: [
      { pattern: 'findOrFail', mustMatch: true, message: 'استخدم findOrFail بدل find (لتجنب null->delete()).' },
      { pattern: "authorize\\(\\s*['\"]delete['\"]", mustMatch: true, message: 'أضف $this->authorize(\'delete\', $invoice) قبل الحذف.' },
      { pattern: 'int\\s+\\$id', mustMatch: true, message: 'حدد نوع المعامل int.' },
    ],
    expected: 'مالك الفاتورة: تُحذف.\nمستخدم آخر: 403 This action is unauthorized.\nمعرّف غير موجود: 404.',
    lineNotes: [{ line: 5, text: 'findOrFail يعيد 404 لمعرّف غير موجود.' }, { line: 6, text: 'InvoicePolicy@delete يقرر. Livewire\\Component يتضمن authorize().' }],
    errors: [{ error: 'Call to a member function delete() on null', meaning: 'find() أعاد null لمعرّف غير موجود.' }, { error: 'AuthorizationException (403)', meaning: 'الـ Policy رفضت — هذا السلوك الصحيح لمستخدم غير مخول.' }],
    runLocally: 'اكتب اختبار Livewire::test(...)->call(\'delete\', $otherInvoice->id)->assertForbidden().'
  },
  {
    id: 'lw-safe-sort', title: 'ترتيب آمن بقائمة بيضاء', topic: 'Livewire', lesson: 'lw-search-pagination', difficulty: 'intermediate',
    file: 'app/Livewire/Products/ProductIndex.php',
    task: 'الترتيب يأخذ اسم العمود من الرابط مباشرة. أضف قائمة بيضاء للأعمدة وقيّد الاتجاه.',
    starter: `<?php

#[Url] public string $sort = 'created_at';
#[Url] public string $dir = 'desc';

public function render()
{
    return view('livewire.products.index', [
        'products' => Product::orderBy($this->sort, $this->dir)->paginate(20),
    ]);
}`,
    solution: `<?php

private const SORTABLE = ['name', 'price', 'created_at'];

#[Url] public string $sort = 'created_at';
#[Url] public string $dir = 'desc';

public function render()
{
    $sort = in_array($this->sort, self::SORTABLE, true) ? $this->sort : 'created_at';
    $dir = $this->dir === 'asc' ? 'asc' : 'desc';

    return view('livewire.products.index', [
        'products' => Product::orderBy($sort, $dir)->paginate(20),
    ]);
}`,
    checks: [
      { pattern: 'in_array\\(', mustMatch: true, message: 'تحقق من sort باستخدام in_array مع قائمة بيضاء.' },
      { pattern: "===\\s*['\"]asc['\"]", mustMatch: true, message: "قيّد الاتجاه: $this->dir === 'asc' ? 'asc' : 'desc'." },
      { pattern: 'orderBy\\(\\s*\\$this->sort', mustMatch: false, message: 'لا تمرر $this->sort مباشرة إلى orderBy.' },
    ],
    expected: '?sort=price&dir=asc → ORDER BY price asc\n?sort=password&dir=x → ORDER BY created_at desc (رفض صامت)',
    lineNotes: [{ line: 3, text: 'القائمة البيضاء في مكان واحد.' }, { line: 10, text: 'أي قيمة خارج القائمة تعود للافتراضي.' }],
    errors: [{ error: 'SQLSTATE[42S22]: Unknown column', meaning: 'تم تمرير اسم عمود غير موجود من الرابط — دليل على غياب القائمة البيضاء.' }],
    runLocally: 'افتح /products?sort=xyz وتأكد أن الصفحة لا تنكسر.'
  },
  {
    id: 'middleware-locale', title: 'Middleware لضبط اللغة', topic: 'Middleware', lesson: 'middleware', difficulty: 'beginner',
    file: 'app/Http/Middleware/SetLocale.php',
    task: 'أكمل handle(): استخدم لغة المستخدم إن وُجدت وإلا ar، واسمح فقط بـ ar و en.',
    starter: `<?php

namespace App\\Http\\Middleware;

use Closure;
use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpFoundation\\Response;

class SetLocale
{
    public function handle(Request $request, Closure $next): Response
    {
        // TODO
    }
}`,
    solution: `<?php

namespace App\\Http\\Middleware;

use Closure;
use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpFoundation\\Response;

class SetLocale
{
    private const SUPPORTED = ['ar', 'en'];

    public function handle(Request $request, Closure $next): Response
    {
        $locale = $request->user()?->locale ?? 'ar';

        app()->setLocale(in_array($locale, self::SUPPORTED, true) ? $locale : 'ar');

        return $next($request);
    }
}`,
    checks: [
      { pattern: 'setLocale\\(', mustMatch: true, message: 'استدعِ app()->setLocale().' },
      { pattern: 'return\\s+\\$next\\(\\s*\\$request\\s*\\)', mustMatch: true, message: 'لا تنس return $next($request).' },
      { pattern: 'in_array\\(', mustMatch: true, message: 'تحقق أن اللغة ضمن القائمة المدعومة.' },
    ],
    expected: "user.locale = 'en' → app()->getLocale() === 'en'\nguest → 'ar'\nuser.locale = 'fr' → 'ar'",
    lineNotes: [{ line: 15, text: 'Null-safe operator للزوار.' }, { line: 19, text: 'بدونها لن يصل الطلب للـ Controller.' }],
    errors: [{ error: 'Return value must be of type Response, null returned', meaning: 'نسيت return $next($request).' }],
    runLocally: "سجله في bootstrap/app.php: $middleware->web(append: [SetLocale::class]);"
  },
  {
    id: 'transaction-transfer', title: 'تحويل رصيد بمعاملة وأقفال', topic: 'Transactions', lesson: 'transactions', difficulty: 'advanced',
    file: 'app/Actions/TransferFunds.php',
    task: 'التحويل الحالي قد يترك رصيدًا ناقصًا عند الفشل، ويسمح بسحب مزدوج متزامن. استخدم DB::transaction و lockForUpdate.',
    starter: `<?php

public function handle(int $fromId, int $toId, int $amount): void
{
    $from = Account::find($fromId);
    $to = Account::find($toId);

    $from->balance -= $amount;
    $from->save();

    $to->balance += $amount;
    $to->save();
}`,
    solution: `<?php

public function handle(int $fromId, int $toId, int $amount): void
{
    if ($amount <= 0 || $fromId === $toId) {
        throw new \\InvalidArgumentException('Invalid transfer.');
    }

    DB::transaction(function () use ($fromId, $toId, $amount) {
        // lock both rows in a consistent order to avoid deadlocks
        $accounts = Account::whereIn('id', [$fromId, $toId])
            ->orderBy('id')
            ->lockForUpdate()
            ->get()
            ->keyBy('id');

        $from = $accounts[$fromId];
        $to = $accounts[$toId];

        if ($from->balance < $amount) {
            throw new \\DomainException('Insufficient balance.');
        }

        $from->decrement('balance', $amount);
        $to->increment('balance', $amount);
    }, attempts: 3);
}`,
    checks: [
      { pattern: 'DB::transaction\\(', mustMatch: true, message: 'لفّ العملية في DB::transaction.' },
      { pattern: 'lockForUpdate\\(', mustMatch: true, message: 'اقفل الصفوف بـ lockForUpdate لمنع السحب المتزامن.' },
      { pattern: 'balance\\s*<\\s*\\$amount', mustMatch: true, message: 'تحقق من كفاية الرصيد داخل المعاملة بعد القفل.' },
      { pattern: "orderBy\\(\\s*['\"]id", mustMatch: true, message: 'اقفل بترتيب ثابت (orderBy id) لتقليل Deadlocks.' },
    ],
    expected: 'رصيد كافٍ: COMMIT — مجموع الرصيدين لم يتغير.\nرصيد غير كافٍ: DomainException + ROLLBACK — لا تغيير.\nطلبان متزامنان: الثاني ينتظر القفل ثم يرى الرصيد المحدّث.',
    lineNotes: [{ line: 9, text: 'كل ما بداخل الدالة يتراجع عند أي استثناء.' }, { line: 13, text: 'SELECT ... FOR UPDATE.' }, { line: 20, text: 'الفحص بعد القفل وليس قبله.' }, { line: 27, text: 'إعادة المحاولة تلقائيًا عند Deadlock.' }],
    errors: [{ error: 'Deadlock found when trying to get lock', meaning: 'قفل الصفوف بترتيبات مختلفة في معاملتين؛ الحل ترتيب ثابت + attempts.' }],
    runLocally: 'اختبر بطلبين متوازيين (مثلًا Pest مع عمليتين) وتحقق أن مجموع الأرصدة ثابت.'
  },
  {
    id: 'php-money', title: 'كائن Money: subtract و equals', topic: 'PHP OOP', lesson: 'php-oop-classes', difficulty: 'beginner',
    file: 'app/Support/Money.php',
    task: 'أضف subtract(Money $other): self يمنع النتيجة السالبة والعملة المختلفة، و equals(Money $other): bool.',
    starter: `<?php

final class Money
{
    public function __construct(
        public readonly int $amount,
        public readonly string $currency,
    ) {}

    // TODO: subtract() and equals()
}`,
    solution: `<?php

final class Money
{
    public function __construct(
        public readonly int $amount,
        public readonly string $currency,
    ) {}

    public function subtract(Money $other): self
    {
        if ($other->currency !== $this->currency) {
            throw new InvalidArgumentException('Currency mismatch.');
        }
        if ($other->amount > $this->amount) {
            throw new InvalidArgumentException('Result would be negative.');
        }

        return new self($this->amount - $other->amount, $this->currency);
    }

    public function equals(Money $other): bool
    {
        return $this->amount === $other->amount && $this->currency === $other->currency;
    }
}`,
    checks: [
      { pattern: 'function\\s+subtract\\s*\\(\\s*Money', mustMatch: true, message: 'عرّف subtract(Money $other).' },
      { pattern: 'function\\s+equals\\s*\\(\\s*Money', mustMatch: true, message: 'عرّف equals(Money $other): bool.' },
      { pattern: 'new\\s+self\\(', mustMatch: true, message: 'أعد كائنًا جديدًا (Immutability) بدل تعديل الحالي.' },
      { pattern: 'currency\\s*!==', mustMatch: true, message: 'تحقق من تطابق العملة.' },
    ],
    expected: "(new Money(500,'EGP'))->subtract(new Money(200,'EGP')) → Money(300, EGP)\nsubtract(new Money(900,'EGP')) → InvalidArgumentException\nequals(new Money(500,'EGP')) → true",
    lineNotes: [{ line: 12, text: 'العملات المختلفة لا تُطرح.' }, { line: 19, text: 'كائن جديد — الأصلي لم يتغير.' }],
    errors: [{ error: 'Cannot modify readonly property Money::$amount', meaning: 'حاولت $this->amount -= ... بدل إنشاء كائن جديد.' }],
    runLocally: 'php artisan tinker ثم جرّب العمليات.'
  },
  {
    id: 'policy-owner', title: 'Policy المالك', topic: 'Authorization', lesson: 'policies-gates', difficulty: 'intermediate',
    file: 'app/Policies/ProjectPolicy.php',
    task: 'العضو يرى المشروع، المالك فقط يعدّل، ولا يُحذف مشروع به مهام مفتوحة.',
    starter: `<?php

class ProjectPolicy
{
    public function view(User $user, Project $project): bool
    {
        return true;
    }

    public function update(User $user, Project $project): bool
    {
        return true;
    }

    public function delete(User $user, Project $project): bool
    {
        return true;
    }
}`,
    solution: `<?php

class ProjectPolicy
{
    public function view(User $user, Project $project): bool
    {
        return $project->members()->whereKey($user->id)->exists()
            || $project->owner_id === $user->id;
    }

    public function update(User $user, Project $project): bool
    {
        return $project->owner_id === $user->id;
    }

    public function delete(User $user, Project $project): Response
    {
        if ($project->owner_id !== $user->id) {
            return Response::deny();
        }

        return $project->tasks()->whereNull('completed_at')->exists()
            ? Response::deny('لا يمكن حذف مشروع به مهام مفتوحة.')
            : Response::allow();
    }
}`,
    checks: [
      { pattern: 'return\\s+true\\s*;', mustMatch: false, message: 'لا تترك return true; — كل دالة يجب أن تفحص شيئًا.' },
      { pattern: 'owner_id\\s*===\\s*\\$user->id', mustMatch: true, message: 'قارن owner_id بمعرّف المستخدم.' },
      { pattern: 'completed_at', mustMatch: true, message: 'تحقق من المهام المفتوحة قبل السماح بالحذف.' },
    ],
    expected: 'عضو: view ✓، update ✗\nمالك بلا مهام مفتوحة: delete ✓\nمالك بمهام مفتوحة: delete ✗ "لا يمكن حذف مشروع به مهام مفتوحة."',
    lineNotes: [{ line: 7, text: 'whereKey + exists: استعلام خفيف بدل تحميل كل الأعضاء.' }, { line: 22, text: 'رسالة رفض واضحة للمستخدم.' }],
    errors: [{ error: 'This action is unauthorized. (403)', meaning: 'الـ Policy رفضت — صحيح لغير المالك.' }],
    runLocally: 'php artisan make:policy ProjectPolicy --model=Project ثم اختبار لكل حالة.'
  },
  {
    id: 'job-idempotent', title: 'Job آمن عند التكرار', topic: 'Queues', lesson: 'jobs-workers', difficulty: 'advanced',
    file: 'app/Jobs/ChargeSubscription.php',
    task: 'الـ Job يُعاد تنفيذه عند الفشل فيخصم من العميل مرتين. اجعله Idempotent وأضف backoff.',
    starter: `<?php

class ChargeSubscription implements ShouldQueue
{
    use Queueable;

    public function __construct(public Invoice $invoice) {}

    public function handle(PaymentGateway $gateway): void
    {
        $gateway->charge($this->invoice->amount, $this->invoice->customer->token);
        $this->invoice->update(['status' => 'paid']);
    }
}`,
    solution: `<?php

class ChargeSubscription implements ShouldQueue
{
    use Queueable;

    public int $tries = 5;
    public array $backoff = [30, 120, 600];

    public function __construct(public Invoice $invoice) {}

    public function handle(PaymentGateway $gateway): void
    {
        if ($this->invoice->status === 'paid') {
            return;
        }

        $gateway->charge(
            $this->invoice->amount,
            $this->invoice->customer->token,
            idempotencyKey: 'invoice-'.$this->invoice->id,
        );

        $this->invoice->update(['status' => 'paid', 'paid_at' => now()]);
    }
}`,
    checks: [
      { pattern: "status\\s*===\\s*['\"]paid['\"]", mustMatch: true, message: 'تخطَّ الفواتير المدفوعة مسبقًا.' },
      { pattern: '[iI]dempotency', mustMatch: true, message: 'مرر مفتاح Idempotency ثابتًا لبوابة الدفع (نفس المفتاح في كل محاولة).' },
      { pattern: '\\$backoff', mustMatch: true, message: 'أضف $backoff لتأخير المحاولات.' },
    ],
    expected: 'المحاولة 1: الخصم نجح ثم فشل update (انقطاع قاعدة) → إعادة.\nالمحاولة 2: البوابة ترى نفس idempotencyKey فتعيد النتيجة السابقة دون خصم جديد → update ينجح.\nالنتيجة: خصم واحد فقط.',
    lineNotes: [{ line: 14, text: 'فحص الحالة يغطي إعادة التشغيل بعد النجاح الكامل.' }, { line: 21, text: 'المفتاح يغطي الحالة الأخطر: نجح الخصم وفشل الحفظ. (معامل افتراضي في واجهتك؛ البوابات الحقيقية تدعم Idempotency-Key.)' }],
    errors: [{ error: 'Double charge reported by customer', meaning: 'إعادة المحاولة بدون Idempotency Key.' }],
    runLocally: 'اختبر بـ FakeGateway يسجل الاستدعاءات، وحاكِ فشل update بعد الخصم.'
  },
]

export const challengeById = Object.fromEntries(challenges.map(c => [c.id, c])) as Record<string, Challenge>
