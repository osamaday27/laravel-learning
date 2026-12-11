import type { LessonContent } from '@/types'

export const phpAuthValidation: Record<string, LessonContent> = {
  'php-oop-classes': {
    what: ['الكلاس (Class) قالب يصف كائنًا: خصائص (بيانات) ودوال (سلوك). الكائن (Object) نسخة فعلية من الكلاس تُنشأ بـ new. والمُنشئ (Constructor) دالة __construct تُنفذ عند الإنشاء لتهيئة الحالة.'],
    why: ['Laravel كله مبني بالكائنات: Models و Controllers و Requests. فهم OOP شرط لفهم أي كود Laravel.'],
    problem: ['البرمجة الإجرائية بمتغيرات عامة ودوال متناثرة تجعل الكود صعب التتبع: من غيّر الرصيد؟ ومن أين؟'],
    internals: ['التغليف (Encapsulation): private/protected تمنع التعديل المباشر من الخارج، والوصول عبر دوال تفرض القواعد.', 'PHP 8 Constructor Property Promotion يعرّف الخاصية ويعيّنها في سطر واحد. readonly (PHP 8.1) تمنع التعديل بعد التهيئة. وأنواع الإرجاع والمعاملات (Type Declarations) مع declare(strict_types=1) تمنع التحويل الضمني.'],
    whereFits: 'أساس كل كلاس في app/.',
    realWorld: 'كلاس Money يمثل مبلغًا بعملة، يمنع جمع عملتين مختلفتين، ويُستخدم في نظام الفواتير.',
    code: [{
      path: 'app/Support/Money.php', lang: 'php', responsibility: 'كائن قيمة (Value Object) غير قابل للتعديل',
      code: `<?php

declare(strict_types=1);

namespace App\\Support;

use InvalidArgumentException;

final class Money
{
    public function __construct(
        public readonly int $amount,     // minor units (piasters/cents)
        public readonly string $currency,
    ) {
        if ($amount < 0) {
            throw new InvalidArgumentException('Amount cannot be negative.');
        }
    }

    public static function of(float $value, string $currency = 'EGP'): self
    {
        return new self((int) round($value * 100), $currency);
    }

    public function add(Money $other): self
    {
        if ($other->currency !== $this->currency) {
            throw new InvalidArgumentException('Currency mismatch.');
        }

        return new self($this->amount + $other->amount, $this->currency);
    }

    public function format(): string
    {
        return number_format($this->amount / 100, 2) . ' ' . $this->currency;
    }
}

// $total = Money::of(150.5)->add(Money::of(49.5));
// echo $total->format(); // 200.00 EGP`,
      notes: [
        { lines: '3', text: 'strict_types: تمرير "5" لمعامل int يرمي TypeError بدل التحويل الصامت.' },
        { lines: '9', text: 'final: لا يمكن وراثته — قرار تصميم لكائنات القيمة.' },
        { lines: '11-14', text: 'Constructor Promotion + readonly: تعريف وتعيين وحماية من التعديل.' },
        { lines: '15-17', text: 'المُنشئ يفرض قاعدة: لا مبالغ سالبة. الكائن صالح دائمًا.' },
        { lines: '20-23', text: 'Named constructor ساكن يسهّل الإنشاء من قيمة عشرية.' },
        { lines: '25-32', text: 'add لا يعدّل الكائن الحالي بل يعيد كائنًا جديدًا (Immutability).' }
      ]
    }],
    flow: ['Money::of(150.5) ← new Money(15050, \'EGP\') ← التحقق في المُنشئ.', 'add() ← فحص العملة ← كائن جديد 20000.', 'format() ← "200.00 EGP".'],
    expected: '200.00 EGP',
    mistakes: [{ wrong: 'خصائص public قابلة للتعديل لبيانات حساسة مثل الرصيد.', fix: 'private/readonly ودوال تفرض القواعد.' }, { wrong: 'تخزين المال كـ float.', fix: 'عدد صحيح بالوحدة الصغرى أو مكتبة مخصصة (brick/money).' }],
    security: ['التحقق في المُنشئ يمنع كائنات بحالة غير صالحة من الانتشار في النظام.'],
    performance: ['الكائنات الصغيرة غير القابلة للتعديل رخيصة جدًا في PHP 8.'],
    exercise: { task: 'أضف دالة subtract() تمنع النتيجة السالبة، و equals(Money $other): bool.', challenge: 'php-money' },
    quiz: [
      { id: 'q1', type: 'code', question: 'ماذا يحدث هنا؟', code: '$m = new Money(100, \'EGP\');\n$m->amount = 500;', options: ['تتغير القيمة لـ 500', 'خطأ: Cannot modify readonly property', 'تُتجاهل', 'تصبح 600'], answer: 1, explanation: 'readonly تُعيّن مرة واحدة فقط داخل نطاق الكلاس عند التهيئة.' },
      { id: 'q2', type: 'mcq', question: 'ما فائدة declare(strict_types=1)؟', options: ['تسريع الكود', 'منع تحويل الأنواع الضمني في معاملات الدوال وقيم الإرجاع', 'تفعيل OOP', 'إخفاء الأخطاء'], answer: 1, explanation: 'تجعل الأخطاء تظهر مبكرًا بدل نتائج خاطئة صامتة.' }
    ]
  },

  'php-interfaces-abstract': {
    what: ['الواجهة (Interface) عقد يحدد الدوال التي يجب أن يوفرها أي كلاس ينفذها، دون أي تنفيذ. الكلاس المجرد (Abstract Class) كلاس لا يُنشأ مباشرة، قد يحتوي تنفيذًا مشتركًا ودوالًا مجردة يكملها الأبناء.'],
    why: ['البرمجة على الواجهة لا على التنفيذ: الكود الذي يستخدم PaymentGateway لا يهتم إن كان Stripe أو Paymob. هذا أساس Service Container و Contracts في Laravel.'],
    problem: ['كود مرتبط بكلاس محدد يتطلب تعديل كل الأماكن عند تغيير المزود.'],
    internals: ['كلاس ينفذ عدة واجهات لكنه يرث كلاسًا واحدًا فقط.', 'الكلاس المجرد مناسب عندما يوجد سلوك مشترك فعلي (Template Method)؛ الواجهة عندما تريد عقدًا فقط.'],
    whereFits: 'app/Contracts للواجهات، وتُربط في AppServiceProvider.',
    realWorld: 'إشعارات عبر SMS من مزودين مختلفين حسب الدولة.',
    code: [{
      path: 'app/Contracts/SmsSender.php', lang: 'php', responsibility: 'العقد',
      code: `<?php

namespace App\\Contracts;

interface SmsSender
{
    public function send(string $phone, string $message): bool;
}`
    }, {
      path: 'app/Services/Sms/BaseHttpSmsSender.php', lang: 'php', responsibility: 'كلاس مجرد بسلوك مشترك',
      code: `<?php

namespace App\\Services\\Sms;

use App\\Contracts\\SmsSender;
use Illuminate\\Support\\Facades\\Log;

abstract class BaseHttpSmsSender implements SmsSender
{
    public function send(string $phone, string $message): bool
    {
        $phone = $this->normalize($phone);
        try {
            return $this->deliver($phone, $message);
        } catch (\\Throwable $e) {
            Log::warning('SMS failed', ['provider' => static::class, 'error' => $e->getMessage()]);
            return false;
        }
    }

    protected function normalize(string $phone): string
    {
        return preg_replace('/\\D+/', '', $phone);
    }

    abstract protected function deliver(string $phone, string $message): bool;
}`,
      notes: [{ lines: '8', text: 'مجرد + ينفذ الواجهة.' }, { lines: '10-19', text: 'Template Method: الخطوات الثابتة هنا، والمتغير في deliver().' }, { lines: '26', text: 'كل مزود يكمل هذه الدالة فقط.' }]
    }, {
      path: 'app/Services/Sms/LogSmsSender.php', lang: 'php', responsibility: 'تنفيذ للتطوير',
      code: `<?php

namespace App\\Services\\Sms;

use Illuminate\\Support\\Facades\\Log;

class LogSmsSender extends BaseHttpSmsSender
{
    protected function deliver(string $phone, string $message): bool
    {
        Log::info("SMS to {$phone}: {$message}");
        return true;
    }
}`
    }],
    flow: ['الكود يطلب SmsSender ← الحاوية تعيد LogSmsSender (محليًا) ← send() من الأب ← deliver() من الابن.'],
    mistakes: [{ wrong: 'واجهة بعشرين دالة.', fix: 'واجهات صغيرة مركزة (Interface Segregation).' }, { wrong: 'كلاس مجرد لمجرد مشاركة دالة واحدة.', fix: 'Trait أو كلاس مساعد قد يكون أنسب.' }],
    security: ['التنفيذ الوهمي (Log) يمنع إرسال رسائل حقيقية من بيئات التطوير.'],
    performance: ['لا تكلفة أداء تذكر للواجهات.'],
    exercise: { task: 'أضف VonageSmsSender يرث BaseHttpSmsSender ويرسل عبر Http::post، واربطه في الإنتاج فقط.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'متى تختار Abstract Class بدل Interface؟', options: ['دائمًا', 'عندما يوجد تنفيذ مشترك حقيقي بين الأبناء', 'عند الحاجة لوراثة متعددة', 'لا فرق'], answer: 1, explanation: 'الواجهة عقد فقط؛ الكلاس المجرد يشارك كودًا. ويمكن الجمع بينهما كما في المثال.' }]
  },

  'php-traits': {
    what: ['الـ Trait مجموعة دوال (وخصائص) يمكن "نسخها" داخل أي كلاس بـ use، لمشاركة سلوك بين كلاسات غير مترابطة بالوراثة.'],
    why: ['PHP لا تدعم الوراثة المتعددة؛ Traits تحل مشاركة السلوك الأفقي. Laravel يستخدمها كثيرًا: HasFactory, SoftDeletes, Notifiable, HasApiTokens.'],
    problem: ['نسخ نفس دالة generateSlug() في Post و Product و Category.'],
    internals: ['الدوال تُدمج في الكلاس وقت الترجمة. عند التعارض بين Trait وآخر: insteadof و as.', 'Eloquent يستدعي تلقائيًا دوال boot{TraitName} و initialize{TraitName} من الـ Traits — هكذا تعمل SoftDeletes.'],
    whereFits: 'app/Models/Concerns أو app/Concerns.',
    realWorld: 'HasSlug لتوليد رابط ودّي تلقائيًا عند الإنشاء.',
    code: [{
      path: 'app/Models/Concerns/HasSlug.php', lang: 'php', responsibility: 'سلوك مشترك لـ Models',
      code: `<?php

namespace App\\Models\\Concerns;

use Illuminate\\Support\\Str;

trait HasSlug
{
    public static function bootHasSlug(): void
    {
        static::creating(function ($model) {
            if (empty($model->slug)) {
                $base = Str::slug($model->{$model->slugSource()});
                $slug = $base;
                $i = 2;
                while (static::where('slug', $slug)->exists()) {
                    $slug = "{$base}-{$i}";
                    $i++;
                }
                $model->slug = $slug;
            }
        });
    }

    protected function slugSource(): string
    {
        return 'title';
    }
}

// class Post extends Model { use HasSlug; }`,
      notes: [{ lines: '9', text: 'boot + اسم الـ Trait: يستدعيها Eloquent تلقائيًا مرة واحدة.' }, { lines: '11', text: 'حدث creating قبل الإدراج.' }, { lines: '16-19', text: 'ضمان التفرد بإضافة رقم.' }, { lines: '25-28', text: 'قابل للتخصيص: Product يعيد \'name\'.' }]
    }],
    flow: ['Post::create([\'title\' => \'مرحبا Laravel\']) ← creating ← slug يُولّد ← INSERT.'],
    mistakes: [{ wrong: 'Trait يعتمد على خصائص غير موجودة في الكلاس.', fix: 'وثّق المتطلبات أو استخدم دوالًا مجردة داخل الـ Trait.' }, { wrong: 'Traits ضخمة تخفي منطقًا كثيرًا.', fix: 'اجعلها صغيرة ومركزة.' }],
    security: ['Str::slug يزيل الرموز الخطرة من الروابط.'],
    performance: ['حلقة exists() قد تتكرر؛ مع عناوين مكررة كثيرًا أضف لاحقة عشوائية بدلًا من الحلقة، ولا تنس قيد unique في قاعدة البيانات.'],
    exercise: { task: 'أنشئ Trait اسمه BelongsToCompany يضيف علاقة company() ويملأ company_id عند الإنشاء من المستخدم الحالي.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'كيف تعمل SoftDeletes بدون أن تكتب شيئًا في boot؟', options: ['سحر', 'Eloquent يستدعي bootSoftDeletes() تلقائيًا من الـ Trait', 'من Service Provider', 'من Migration'], answer: 1, explanation: 'نمط boot{TraitName} يجعل الـ Traits تسجل Global Scopes وأحداثًا تلقائيًا.' }]
  },

  'php-namespaces-composer': {
    what: ['Namespace يجمع الكلاسات تحت مسار منطقي (App\\Models) لمنع تعارض الأسماء. Autoloading يحمّل ملف الكلاس تلقائيًا عند أول استخدام. Composer مدير الحزم الذي يثبت المكتبات ويولّد الـ autoloader. PSR-4 هو المعيار الذي يربط Namespace بمسار المجلد.'],
    why: ['بدونها: require_once لكل ملف يدويًا، وتعارض كلاس User من حزمتين.'],
    problem: ['قائمة require طويلة في أعلى كل ملف وأخطاء "Cannot redeclare class".'],
    internals: ['composer.json: "autoload": {"psr-4": {"App\\\\": "app/"}} يعني App\\Models\\Order ← app/Models/Order.php.', 'Composer يسجل دالة عبر spl_autoload_register تحوّل اسم الكلاس لمسار. composer dump-autoload -o يولّد خريطة كلاسات للأداء.', 'composer.lock يثبت الإصدارات الدقيقة؛ composer install يقرأه (للإنتاج والفريق)، composer update يحدّثه.', 'PSR-12 (أسلوب الكود)، PSR-4 (التحميل)، PSR-7/15 (HTTP)، PSR-3 (السجلات).'],
    whereFits: 'جذر كل مشروع Laravel.',
    realWorld: 'إضافة مجلد app/Domain/Billing بـ namespace App\\Domain\\Billing يعمل فورًا بدون إعداد.',
    code: [{
      path: 'composer.json', lang: 'json', responsibility: 'جزء التحميل التلقائي',
      code: `{
    "require": {
        "php": "^8.2",
        "laravel/framework": "^12.0"
    },
    "autoload": {
        "psr-4": {
            "App\\\\": "app/",
            "Database\\\\Factories\\\\": "database/factories/",
            "Database\\\\Seeders\\\\": "database/seeders/"
        },
        "files": ["app/helpers.php"]
    }
}`,
      notes: [{ lines: '3-4', text: '^12.0 يقبل 12.x ويرفض 13.' }, { lines: '8', text: 'جذر App ← مجلد app.' }, { lines: '12', text: 'ملفات دوال عامة تُحمّل دائمًا (شغّل composer dump-autoload بعد إضافتها).' }]
    }, {
      path: 'app/Domain/Billing/InvoiceNumber.php', lang: 'php', responsibility: 'Namespace يطابق المسار',
      code: `<?php

namespace App\\Domain\\Billing;

use Illuminate\\Support\\Carbon;

final class InvoiceNumber
{
    public static function next(int $sequence, ?Carbon $date = null): string
    {
        $date ??= now();
        return sprintf('INV-%s-%05d', $date->format('Ym'), $sequence);
    }
}

// elsewhere:
// use App\\Domain\\Billing\\InvoiceNumber;
// InvoiceNumber::next(42); // INV-202612-00042`,
      notes: [{ lines: '3', text: 'يجب أن يطابق app/Domain/Billing.' }, { lines: '5', text: 'استيراد بـ use.' }]
    }, {
      path: 'terminal', lang: 'bash', responsibility: 'أوامر Composer الأساسية',
      code: `composer require spatie/laravel-permission   # add a package
composer require --dev larastan/larastan      # dev-only package
composer install --no-dev --optimize-autoloader   # production deploy
composer update laravel/framework            # update one package
composer dump-autoload                       # regenerate autoloader`
    }],
    flow: ['الكود يستخدم InvoiceNumber ← PHP لا يعرفه ← autoloader ← App\\Domain\\Billing\\InvoiceNumber ← app/Domain/Billing/InvoiceNumber.php ← require.'],
    mistakes: [{ wrong: 'Namespace لا يطابق المسار أو حالة الأحرف.', fix: 'Linux حساس لحالة الأحرف؛ Models ≠ models.' }, { wrong: 'composer update على الإنتاج.', fix: 'composer install من composer.lock.' }, { wrong: 'عدم رفع composer.lock إلى Git.', fix: 'ارفعه دائمًا في التطبيقات.' }],
    security: ['composer audit يفحص الحزم المثبتة ضد ثغرات معروفة.', 'لا تثبت حزمًا مجهولة بدون مراجعة المصدر والتحديثات.'],
    performance: ['--optimize-autoloader (classmap) في الإنتاج.'],
    exercise: { task: 'أنشئ app/Support/helpers.php بدالة money_format_egp() وسجّله في files ثم استخدمه في Blade.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'ما الفرق بين composer install و composer update؟', options: ['لا فرق', 'install يثبت الإصدارات المقفلة في composer.lock، update يحل إصدارات جديدة ويحدّث القفل', 'update للإنتاج', 'install يحذف الحزم'], answer: 1, explanation: 'install يضمن نفس الإصدارات لدى الجميع؛ update يغيّرها.' }]
  },

  'php-solid': {
    what: ['SOLID خمسة مبادئ تصميم: S — مسؤولية واحدة لكل كلاس، O — مفتوح للتوسعة مغلق للتعديل، L — يمكن استبدال الأب بالابن دون كسر السلوك، I — واجهات صغيرة متخصصة، D — الاعتماد على التجريد لا التنفيذ.'],
    why: ['كود يسهل تعديله واختباره مع نمو المشروع. Laravel نفسه مثال تطبيقي: Contracts (D) و Middleware (O) و Form Requests (S).'],
    problem: ['Controller يتحقق ويحسب ويخزن ويرسل بريدًا ويولد PDF — أي تعديل يكسر شيئًا آخر.'],
    internals: ['S: سبب واحد للتغيير. O: إضافة نوع خصم جديد بكلاس جديد بدل if/else جديد. L: ابن لا يرمي استثناء حيث يعد الأب بقيمة. I: لا تجبر كلاسًا على تنفيذ دوال لا يحتاجها. D: الخدمة تطلب PaymentGateway لا StripeGateway.'],
    whereFits: 'دليل لتصميم Services و Actions و Contracts — مع الحذر من الإفراط.',
    realWorld: 'نظام خصومات: نسبة مئوية، مبلغ ثابت، اشترِ 2 واحصل على 1 — كل منها كلاس.',
    code: [{
      path: 'app/Pricing/DiscountRule.php', lang: 'php', responsibility: 'O + D: عقد قابل للتوسعة',
      code: `<?php

namespace App\\Pricing;

use App\\Models\\Cart;

interface DiscountRule
{
    public function applies(Cart $cart): bool;

    /** discount amount in minor units */
    public function amount(Cart $cart): int;
}`
    }, {
      path: 'app/Pricing/Rules/PercentageDiscount.php', lang: 'php', responsibility: 'S: قاعدة واحدة',
      code: `<?php

namespace App\\Pricing\\Rules;

use App\\Models\\Cart;
use App\\Pricing\\DiscountRule;

final class PercentageDiscount implements DiscountRule
{
    public function __construct(private int $percent, private int $minSubtotal = 0) {}

    public function applies(Cart $cart): bool
    {
        return $cart->subtotal() >= $this->minSubtotal;
    }

    public function amount(Cart $cart): int
    {
        return intdiv($cart->subtotal() * $this->percent, 100);
    }
}`
    }, {
      path: 'app/Pricing/PriceCalculator.php', lang: 'php', responsibility: 'لا يتغير عند إضافة قاعدة جديدة',
      code: `<?php

namespace App\\Pricing;

use App\\Models\\Cart;

final class PriceCalculator
{
    /** @param iterable<DiscountRule> $rules */
    public function __construct(private iterable $rules) {}

    public function total(Cart $cart): int
    {
        $discount = 0;
        foreach ($this->rules as $rule) {
            if ($rule->applies($cart)) {
                $discount += $rule->amount($cart);
            }
        }

        return max(0, $cart->subtotal() - $discount);
    }
}`,
      notes: [{ lines: '10', text: 'D: يعتمد على DiscountRule المجرد.' }, { lines: '15-19', text: 'O: إضافة FixedAmountDiscount لا تحتاج تعديل هذا الملف.' }]
    }],
    flow: ['PriceCalculator يمر على القواعد ← كل قاعدة تقرر وتحسب ← المجموع مع حد أدنى صفر.'],
    mistakes: [{ wrong: 'تطبيق SOLID بالإفراط: واجهة لكل كلاس حتى بدون تنفيذ ثانٍ.', fix: 'أضف التجريد عندما يظهر سبب حقيقي (تبديل، اختبار، تعدد أنواع).' }],
    security: ['max(0, ...) يمنع إجمالي سالب بسبب تراكم الخصومات.'],
    performance: ['لا تكلفة تذكر؛ الفائدة في الصيانة.'],
    exercise: { task: 'أضف FixedAmountDiscount و BuyXGetYDiscount، وسجّل القواعد في الحاوية باستخدام tagged().' },
    quiz: [{ id: 'q1', type: 'scenario', question: 'كل نوع خصم جديد يتطلب إضافة elseif في PriceCalculator. أي مبدأ مكسور؟', options: ['S', 'O (Open/Closed)', 'L', 'I'], answer: 1, explanation: 'الكلاس يجب أن يُوسَّع بإضافة كود جديد لا بتعديل القديم.' }]
  },

  'auth-overview': {
    what: ['المصادقة (Authentication): من أنت؟ — التحقق من الهوية (تسجيل دخول، رمز API). التفويض (Authorization): ماذا يحق لك؟ — التحقق من الصلاحية (هل يستطيع هذا المستخدم حذف هذه الفاتورة؟).'],
    why: ['الخلط بينهما سبب شائع للثغرات: مستخدم مسجل دخوله (مصادَق) يعدّل بيانات غيره (غير مفوَّض).'],
    problem: ['كثرة الخيارات: Starter Kits و Fortify و Sanctum و Passport و JWT — واختيار الخاطئ يعقّد المشروع.'],
    internals: ['Guards تحدد كيف يُصادَق المستخدم (session للويب، sanctum للـ API). Providers تحدد من أين يُجلب (Eloquent).', 'Gates و Policies للتفويض. auth()->user() و $request->user() يعيدان المستخدم الحالي.'],
    whereFits: 'Middleware auth للمصادقة، و Policies/Gates للتفويض.',
    realWorld: 'متجر: الزبائن يسجلون عبر الويب (Session)، وتطبيق الموبايل يستخدم Sanctum Tokens، والشركاء الخارجيون يحتاجون OAuth (Passport).',
    code: [{
      path: 'decision-guide', lang: 'text', responsibility: 'دليل اختيار حل المصادقة (Laravel 12)',
      code: `Need                                             -> Choose
-------------------------------------------------------------------------------
New app with ready login/register/reset UI      -> Official starter kit (Livewire / React / Vue / Svelte)
Custom UI, want backend auth logic only          -> Laravel Fortify (headless)
SPA on same top-level domain                     -> Sanctum (cookie-based SPA auth)
Mobile app / simple API tokens with abilities    -> Sanctum (personal access tokens)
Third parties need OAuth2 (authorization server) -> Laravel Passport
Stateless JWT required by an external system     -> third-party JWT package (verify compatibility)
SSO, social login, passkeys                      -> Starter kit WorkOS AuthKit variant / Socialite

Notes:
- Breeze and Jetstream no longer receive updates since the Laravel 12 starter kits.
- Fortify and Sanctum can be used together (Fortify for flows, Sanctum for tokens).`
    }, {
      path: 'routes/web.php', lang: 'php', responsibility: 'المصادقة مقابل التفويض في الكود',
      code: `<?php

use App\\Http\\Controllers\\InvoiceController;
use App\\Models\\Invoice;
use Illuminate\\Support\\Facades\\Route;

Route::middleware('auth')->group(function () {        // authentication
    Route::get('/invoices/{invoice}', [InvoiceController::class, 'show'])
        ->can('view', 'invoice');                       // authorization (InvoicePolicy@view)

    Route::post('/invoices', [InvoiceController::class, 'store'])
        ->can('create', Invoice::class);
});`,
      notes: [{ lines: '7', text: 'auth: يجب أن يكون المستخدم مسجلًا.' }, { lines: '9', text: '->can() على المسار: يفحص Policy على الموديل المربوط.' }]
    }],
    flow: ['الطلب ← auth middleware: هل توجد جلسة صالحة؟ لا ← تحويل لـ /login.', 'نعم ← can:view: InvoicePolicy@view(user, invoice) ← false ← 403.'],
    mistakes: [{ wrong: 'اختيار Passport لتطبيق موبايل خاص بك فقط.', fix: 'Sanctum أبسط بكثير لهذا الاستخدام.' }, { wrong: 'الاكتفاء بـ auth على مسارات تعرض بيانات خاصة.', fix: 'أضف تفويضًا على مستوى السجل.' }],
    security: ['MFA للحسابات الإدارية.', 'Rate limiting على تسجيل الدخول (Fortify وحزم البداية تتضمنه).'],
    performance: ['Session driver بـ Redis أو database في التطبيقات متعددة الخوادم.'],
    exercise: { task: 'لمشروعك الحالي: حدد هل تحتاج Session أم Sanctum Tokens أم الاثنين، واكتب السبب في سطرين.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'مستخدم مسجل يفتح /invoices/99 الخاصة بشركة أخرى ويراها. أي جزء ناقص؟', options: ['Authentication', 'Authorization', 'CSRF', 'Encryption'], answer: 1, explanation: 'الهوية معروفة؛ المفقود فحص الحق في الوصول لهذا السجل.' },
      { id: 'q2', type: 'scenario', question: 'تطبيق موبايل تابع لك يحتاج تسجيل دخول ورموز بصلاحيات بسيطة. الأنسب؟', options: ['Passport', 'Sanctum Personal Access Tokens', 'JWT يدوي', 'Basic Auth'], answer: 1, explanation: 'Passport مخصص لسيناريوهات OAuth2 كاملة مع عملاء خارجيين؛ Sanctum أبسط لتطبيقاتك.' }
    ]
  },

  'sanctum': {
    what: ['Laravel Sanctum حزمة مصادقة خفيفة بنمطين: (1) SPA Authentication عبر الكوكيز والجلسات لتطبيقات الواجهة على نفس النطاق، (2) Personal Access Tokens لتطبيقات الموبايل والـ APIs، مع "قدرات" (Abilities) لكل رمز.'],
    why: ['يغطي أغلب احتياجات API الداخلية بدون تعقيد OAuth2.'],
    problem: ['تخزين رموز نصية بدون تشفير، أو بناء نظام رموز يدوي ناقص.'],
    internals: ['php artisan install:api يثبت Sanctum وينشئ routes/api.php وجدول personal_access_tokens (Laravel 11+).', 'createToken() يخزن تجزئة SHA-256 للرمز في قاعدة البيانات ويعيد النص الأصلي مرة واحدة فقط (plainTextToken بصيغة id|token).', 'الطلبات ترسل Authorization: Bearer <token>، والـ guard sanctum يتحقق. tokenCan() يفحص القدرات.'],
    whereFits: 'routes/api.php مع middleware auth:sanctum.',
    realWorld: 'تطبيق موبايل لعيادة: الطبيب يحصل على رمز بقدرات appointments:read و appointments:write.',
    interactiveDiagram: 'api-auth',
    code: [{
      path: 'routes/api.php', lang: 'php', responsibility: 'إصدار الرمز والمسارات المحمية',
      code: `<?php

use App\\Http\\Controllers\\Api\\AppointmentController;
use App\\Http\\Controllers\\Api\\TokenController;
use Illuminate\\Support\\Facades\\Route;

Route::post('/tokens', [TokenController::class, 'store'])->middleware('throttle:6,1');

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/appointments', [AppointmentController::class, 'index']);
    Route::post('/appointments', [AppointmentController::class, 'store'])
        ->middleware('abilities:appointments:write');
    Route::delete('/tokens/current', [TokenController::class, 'destroy']);
});`,
      notes: [{ lines: '7', text: 'تحديد المعدل: 6 محاولات في الدقيقة لمنع التخمين.' }, { lines: '9', text: 'كل المسارات هنا تتطلب رمزًا صالحًا.' }, { lines: '12', text: 'يتطلب تسجيل alias abilities لـ CheckAbilities في bootstrap/app.php.' }]
    }, {
      path: 'app/Http/Controllers/Api/TokenController.php', lang: 'php', responsibility: 'تسجيل الدخول وإصدار/إلغاء الرمز',
      code: `<?php

namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use App\\Models\\User;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Hash;
use Illuminate\\Validation\\ValidationException;

class TokenController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
            'device_name' => ['required', 'string', 'max:100'],
        ]);

        $user = User::where('email', $data['email'])->first();

        if (! $user || ! Hash::check($data['password'], $user->password)) {
            throw ValidationException::withMessages(['email' => __('auth.failed')]);
        }

        $abilities = $user->is_doctor
            ? ['appointments:read', 'appointments:write']
            : ['appointments:read'];

        $token = $user->createToken($data['device_name'], $abilities, now()->addDays(30));

        return response()->json(['token' => $token->plainTextToken], 201);
    }

    public function destroy(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->noContent();
    }
}`,
      notes: [{ lines: '23-25', text: 'رسالة خطأ موحدة لا تكشف إن كان البريد موجودًا.' }, { lines: '27-29', text: 'القدرات حسب دور المستخدم.' }, { lines: '31', text: 'المعامل الثالث تاريخ انتهاء الرمز. User يجب أن يستخدم HasApiTokens.' }, { lines: '33', text: 'النص الكامل يُعرض مرة واحدة فقط؛ المخزن تجزئته.' }, { lines: '38', text: 'تسجيل الخروج: حذف الرمز الحالي فقط.' }]
    }, {
      path: 'bootstrap/app.php', lang: 'php', responsibility: 'تسجيل middleware القدرات',
      code: `->withMiddleware(function (Middleware $middleware) {
    $middleware->alias([
        'abilities' => \\Laravel\\Sanctum\\Http\\Middleware\\CheckAbilities::class,
        'ability' => \\Laravel\\Sanctum\\Http\\Middleware\\CheckForAnyAbility::class,
    ]);
})`
    }],
    flow: ['POST /api/tokens ← تحقق ← Hash::check ← createToken ← إعادة الرمز.', 'GET /api/appointments مع Bearer ← auth:sanctum يجد التجزئة المطابقة ← $request->user().', 'POST /api/appointments ← abilities:appointments:write ← 403 إن لم تكن القدرة موجودة.'],
    expected: '{"token":"1|abc..."} ثم 200 للقراءة، و 403 لمستخدم بلا قدرة الكتابة.',
    mistakes: [{ wrong: 'رموز بلا انتهاء صلاحية.', fix: 'مرر expiresAt أو اضبط expiration في config/sanctum.php.' }, { wrong: 'الاعتماد على القدرات وحدها.', fix: 'القدرات تحدد ما يسمح به الرمز؛ ما زلت تحتاج Policies لصلاحية السجل.' }],
    security: ['أرسل الرموز عبر HTTPS فقط.', 'احذف الرموز عند تغيير كلمة المرور.', 'php artisan sanctum:prune-expired لتنظيف الرموز المنتهية (جدوله).'],
    performance: ['كل طلب يبحث عن الرمز في قاعدة البيانات ويحدّث last_used_at.'],
    exercise: { task: 'أضف مسار GET /api/tokens يعرض أجهزة المستخدم (اسم الرمز وآخر استخدام) مع إمكانية إلغاء رمز جهاز محدد.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'كيف يُخزن رمز Sanctum في قاعدة البيانات؟', options: ['كنص صريح', 'تجزئة SHA-256', 'مشفر بـ APP_KEY', 'لا يُخزن'], answer: 1, explanation: 'تسريب قاعدة البيانات لا يكشف الرموز الصالحة؛ لذلك يُعرض النص مرة واحدة فقط.' },
      { id: 'q2', type: 'mcq', question: 'أي أمر يجهّز Sanctum و routes/api.php في Laravel 12؟', options: ['php artisan sanctum:install', 'php artisan install:api', 'composer require sanctum', 'php artisan make:api'], answer: 1, explanation: 'منذ Laravel 11 لا يوجد routes/api.php افتراضيًا؛ install:api يضيفه ويثبت Sanctum.' }
    ]
  },

  'policies-gates': {
    what: ['Gates دوال تفويض عامة (مثل: هل يدخل المستخدم لوحة الإدارة؟). Policies كلاسات تجمع قواعد التفويض لـ Model واحد (view, create, update, delete...).'],
    why: ['تجميع قواعد الصلاحيات في مكان واحد قابل للاختبار بدل if متناثرة في Controllers و Blade.'],
    problem: ['if ($user->id === $invoice->user_id || $user->is_admin) مكررة في 12 مكانًا.'],
    internals: ['Laravel يكتشف Policies تلقائيًا: App\\Models\\Invoice ← App\\Policies\\InvoicePolicy.', 'before() في الـ Policy تُنفذ قبل كل الدوال (للمدير العام). إرجاع null منها يعني "تابع الفحص العادي".', 'الاستخدام: Gate::authorize() و $user->can() و @can في Blade و ->can() على المسارات و $this->authorize() في Livewire و Form Requests.', 'Response::deny(\'رسالة\') لرسائل مخصصة، و denyAsNotFound() لإخفاء وجود المورد (404).'],
    whereFits: 'app/Policies، والـ Gates في AppServiceProvider::boot.',
    realWorld: 'نظام فواتير متعدد الشركات: الموظف يرى فواتير شركته، يعدّل المسودات فقط، والمدير يحذف.',
    code: [{
      path: 'app/Policies/InvoicePolicy.php', lang: 'php', responsibility: 'قواعد الفاتورة',
      code: `<?php

namespace App\\Policies;

use App\\Models\\Invoice;
use App\\Models\\User;
use Illuminate\\Auth\\Access\\Response;

class InvoicePolicy
{
    public function before(User $user, string $ability): ?bool
    {
        return $user->is_super_admin ? true : null;
    }

    public function view(User $user, Invoice $invoice): Response
    {
        return $user->company_id === $invoice->company_id
            ? Response::allow()
            : Response::denyAsNotFound();
    }

    public function update(User $user, Invoice $invoice): Response
    {
        if ($user->company_id !== $invoice->company_id) {
            return Response::denyAsNotFound();
        }

        return $invoice->status === 'draft'
            ? Response::allow()
            : Response::deny('لا يمكن تعديل فاتورة صادرة.');
    }

    public function delete(User $user, Invoice $invoice): bool
    {
        return $user->company_id === $invoice->company_id && $user->hasRole('manager');
    }
}`,
      notes: [{ lines: '11-14', text: 'المدير العام يتجاوز كل الفحوص؛ null للباقين.' }, { lines: '18-20', text: '404 بدل 403 حتى لا يعرف المستخدم أن الفاتورة موجودة.' }, { lines: '29-31', text: 'رسالة مخصصة تظهر للمستخدم.' }, { lines: '36', text: 'hasRole من spatie/laravel-permission (أو منطقك الخاص).' }]
    }, {
      path: 'resources/views/invoices/show.blade.php', lang: 'blade', responsibility: 'الاستخدام في الواجهة',
      code: `@can('update', $invoice)
    <a href="{{ route('invoices.edit', $invoice) }}">تعديل</a>
@endcan

@cannot('delete', $invoice)
    <p class="text-sm">لا تملك صلاحية الحذف</p>
@endcannot`,
      notes: [{ lines: '1-3', text: 'إخفاء الزر لتجربة المستخدم — والحماية الحقيقية في الـ Controller.' }]
    }],
    flow: ['Gate::authorize(\'update\', $invoice) ← اكتشاف InvoicePolicy ← before() ← null ← update() ← deny ← AuthorizationException ← 403 مع الرسالة.'],
    mistakes: [{ wrong: '@can في Blade فقط.', fix: 'افحص في الخادم دائمًا (Controller/Livewire action/Form Request).' }, { wrong: 'before() تعيد false للمستخدمين العاديين.', fix: 'false يرفض كل شيء؛ أعد null لمتابعة الفحص.' }],
    security: ['denyAsNotFound يقلل تسريب المعلومات عن وجود الموارد.', 'اختبر كل Policy (موظف من شركة أخرى، حالات مختلفة).'],
    performance: ['تجنب استعلامات ثقيلة داخل Policies التي تُفحص في الحلقات (@can لكل صف) — حمّل العلاقات مسبقًا.'],
    exercise: { task: 'اكتب ProjectPolicy: العضو يرى المشروع، المالك فقط يعدّل، ولا أحد يحذف مشروعًا به مهام مفتوحة.', challenge: 'policy-owner' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ماذا تعني null من before()؟', options: ['رفض', 'سماح', 'تابع إلى دالة الصلاحية المحددة', 'خطأ'], answer: 2, explanation: 'true يسمح فورًا، false يرفض فورًا، null يكمل الفحص الطبيعي.' },
      { id: 'q2', type: 'mcq', question: 'متى تستخدم denyAsNotFound()؟', options: ['دائمًا', 'عندما لا تريد كشف وجود المورد لمن لا يملك صلاحية رؤيته', 'للأخطاء البرمجية', 'للمسارات غير الموجودة'], answer: 1, explanation: 'يعيد 404 بدل 403، مفيد في الأنظمة متعددة المستأجرين.' }
    ]
  },

  'form-requests': {
    what: ['Form Request كلاس مخصص لتحقق طلب معين وتفويضه، يُحقن في الـ Controller فيُنفذ التحقق قبل الدالة. القواعد المخصصة (Custom Rules) كلاسات تطبق ValidationRule لمنطق تحقق خاص.'],
    why: ['Controller نظيف، وقواعد قابلة لإعادة الاستخدام والاختبار، ورسائل عربية موحدة.'],
    problem: ['$request->validate([...]) بأربعين سطرًا داخل كل دالة.'],
    internals: ['ترتيب التنفيذ: authorize() ← prepareForValidation() ← rules() ← after() ← عند الفشل Redirect للخلف مع الأخطاء (أو JSON 422 لطلبات API).', 'messages() و attributes() لتخصيص الرسائل وأسماء الحقول. ملفات lang/ar/validation.php للترجمة العامة (php artisan lang:publish).'],
    whereFits: 'app/Http/Requests، تُحقن في دوال store/update.',
    realWorld: 'طلب إنشاء منتج: SKU فريد، سعر بين حدود، تصنيف موجود، صورة اختيارية، وقاعدة مخصصة لرقم ضريبي.',
    code: [{
      path: 'app/Http/Requests/StoreProductRequest.php', lang: 'php', responsibility: 'تحقق وتفويض إنشاء منتج',
      code: `<?php

namespace App\\Http\\Requests;

use App\\Models\\Product;
use App\\Rules\\ValidSku;
use Illuminate\\Foundation\\Http\\FormRequest;
use Illuminate\\Validation\\Rule;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('create', Product::class);
    }

    protected function prepareForValidation(): void
    {
        $this->merge(['sku' => strtoupper(trim((string) $this->sku))]);
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:150'],
            'sku' => ['required', new ValidSku, Rule::unique('products', 'sku')],
            'price' => ['required', 'decimal:0,2', 'min:0', 'max:1000000'],
            'category_id' => ['required', Rule::exists('categories', 'id')->where('is_active', true)],
            'image' => ['nullable', 'image', 'mimes:jpg,png,webp', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return ['sku.unique' => 'رمز المنتج مستخدم بالفعل.'];
    }

    public function attributes(): array
    {
        return ['name' => 'اسم المنتج', 'price' => 'السعر', 'category_id' => 'التصنيف'];
    }
}`,
      notes: [{ lines: '12-15', text: 'false ← 403 قبل التحقق.' }, { lines: '17-20', text: 'تنظيف المدخلات قبل القواعد.' }, { lines: '26', text: 'قاعدة كلاس مخصصة + unique.' }, { lines: '27', text: 'decimal:0,2 يسمح بخانتين عشريتين كحد أقصى.' }, { lines: '28', text: 'exists مع شرط إضافي: التصنيف نشط.' }]
    }, {
      path: 'app/Rules/ValidSku.php', lang: 'php', responsibility: 'قاعدة مخصصة',
      code: `<?php

namespace App\\Rules;

use Closure;
use Illuminate\\Contracts\\Validation\\ValidationRule;

class ValidSku implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if (! preg_match('/^[A-Z]{3}-\\d{4,6}$/', (string) $value)) {
            $fail('صيغة :attribute يجب أن تكون مثل ABC-1234.');
        }
    }
}`,
      notes: [{ lines: '8', text: 'أنشئه بـ php artisan make:rule ValidSku.' }, { lines: '13', text: ':attribute يُستبدل باسم الحقل.' }]
    }],
    flow: ['POST /products ← الحاوية تنشئ StoreProductRequest ← authorize ← prepareForValidation ← rules ← فشل: Redirect مع $errors ← نجاح: store($request) و $request->validated().'],
    mistakes: [{ wrong: "'image' => 'mimes:jpg' فقط.", fix: 'أضف image أو mimetypes للتحقق من المحتوى الفعلي، و max للحجم.' }, { wrong: 'authorize() تعيد true دائمًا دون تفكير.', fix: 'إما تفويض حقيقي هنا أو في الـ Controller — لا تتركه منسيًا.' }],
    security: ['التحقق في الخادم إلزامي. exists و unique مع شروط تمنع ربط سجلات من شركة أخرى.'],
    performance: ['قواعد exists/unique تنفذ استعلامات؛ تأكد من الفهارس.'],
    exercise: { task: 'أنشئ UpdateProductRequest يعيد استخدام القواعد مع Rule::unique(...)->ignore($this->route(\'product\')).' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'ماذا يحدث لطلب API (Accept: application/json) عند فشل التحقق في Form Request؟', options: ['Redirect', 'استجابة JSON 422 بالأخطاء', '500', 'يُتجاهل'], answer: 1, explanation: 'Laravel يكتشف أن الطلب يتوقع JSON فيعيد 422 مع message و errors.' }]
  },

  'file-uploads': {
    what: ['رفع الملفات في Laravel عبر UploadedFile و Storage Facade. أقراص التخزين (Disks) في config/filesystems.php: local (خاص في storage/app/private في Laravel 11+)، public (storage/app/public مع رابط رمزي)، و s3 (أو أي خدمة متوافقة).'],
    why: ['واجهة واحدة لأي مخزن: تنتقل من التخزين المحلي إلى S3 بتغيير متغير بيئة.'],
    problem: ['حفظ الملفات في public/ مباشرة بأسماء المستخدم الأصلية = ملفات قابلة للتنفيذ وتعارض أسماء وتسريب مستندات.'],
    internals: ['$request->file(\'doc\')->store(\'invoices\', \'local\') يولد اسمًا عشوائيًا فريدًا ويعيد المسار.', 'التنزيل الآمن: Storage::download() من قرص خاص بعد التفويض، أو temporaryUrl() روابط موقعة مؤقتة (S3، وفي Laravel 11+ للقرص local أيضًا مع serve).', 'php artisan storage:link يربط public/storage بـ storage/app/public.'],
    whereFits: 'Controllers/Actions لاستقبال الملفات، وقرص مناسب لكل نوع (عام للصور، خاص للمستندات).',
    realWorld: 'مرفقات فواتير المورّدين: خاصة، تُنزل فقط لموظفي المحاسبة في الشركة.',
    code: [{
      path: 'app/Http/Controllers/InvoiceAttachmentController.php', lang: 'php', responsibility: 'رفع وتنزيل آمن',
      code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Invoice;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Gate;
use Illuminate\\Support\\Facades\\Storage;

class InvoiceAttachmentController extends Controller
{
    public function store(Request $request, Invoice $invoice)
    {
        Gate::authorize('update', $invoice);

        $request->validate([
            'file' => ['required', 'file', 'mimes:pdf,jpg,png', 'max:5120'],
        ]);

        $file = $request->file('file');
        $path = $file->store("invoices/{$invoice->id}", 'local');

        $invoice->attachments()->create([
            'path' => $path,
            'original_name' => $file->getClientOriginalName(),
            'mime' => $file->getMimeType(),
            'size' => $file->getSize(),
        ]);

        return back()->with('status', 'تم رفع المرفق');
    }

    public function download(Invoice $invoice, int $attachmentId)
    {
        Gate::authorize('view', $invoice);
        $attachment = $invoice->attachments()->findOrFail($attachmentId);

        return Storage::disk('local')->download($attachment->path, $attachment->original_name);
    }
}`,
      notes: [{ lines: '17', text: 'max بالكيلوبايت (5MB).' }, { lines: '21', text: 'قرص local خاص: لا يمكن الوصول له برابط مباشر. اسم عشوائي آمن.' }, { lines: '25', text: 'الاسم الأصلي يُحفظ للعرض فقط، لا كمسار.' }, { lines: '36', text: 'البحث عبر العلاقة يضمن أن المرفق يتبع هذه الفاتورة.' }, { lines: '38', text: 'التنزيل يمر عبر Laravel بعد التفويض، باسم ودّي.' }]
    }, {
      path: '.env', lang: 'env', responsibility: 'التبديل إلى S3',
      code: `FILESYSTEM_DISK=s3
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_DEFAULT_REGION=eu-central-1
AWS_BUCKET=my-app-files
# composer require league/flysystem-aws-s3-v3 "^3.0"`
    }],
    flow: ['رفع ← تفويض ← تحقق ← store بقرص خاص ← سجل في قاعدة البيانات.', 'تنزيل ← تفويض ← المرفق من علاقة الفاتورة ← بث الملف.'],
    mistakes: [{ wrong: 'storeAs($dir, $file->getClientOriginalName()).', fix: 'أسماء المستخدم قد تحتوي ../ أو تتصادم؛ استخدم store() أو hashName().' }, { wrong: 'مستندات حساسة على قرص public.', fix: 'قرص خاص + تنزيل مُفوَّض أو روابط موقعة قصيرة الأجل.' }],
    security: ['تحقق من MIME الفعلي والحجم.', 'لا تخدم ملفات قابلة للتنفيذ من مجلد عام.', 'روابط S3 الموقعة قصيرة الأجل (5-15 دقيقة).'],
    performance: ['للملفات الكبيرة: رفع مباشر إلى S3 من المتصفح بروابط موقعة لتخفيف الخادم.', 'Storage::readStream للتنزيلات الكبيرة.'],
    exercise: { task: 'أضف حذف المرفق: احذف الملف من التخزين ثم السجل، داخل Policy التحقق من الصلاحية.' },
    quiz: [{ id: 'q1', type: 'mcq', question: 'أين تخزن عقود الموظفين (PDF)؟', options: ['قرص public', 'قرص خاص (local أو s3 private) مع تنزيل بعد التفويض', 'مجلد public/ مباشرة', 'قاعدة البيانات كـ base64'], answer: 1, explanation: 'المستندات الحساسة لا يجب أن تكون قابلة للوصول برابط مباشر.' }]
  }
}
