import type { LessonContent } from '@/types'

export const livewire: Record<string, LessonContent> = {
  'lw-what-is': {
    what: [
      'Livewire هو إطار عمل Full-Stack لـ Laravel يسمح لك ببناء واجهات تفاعلية (بحث فوري، نماذج بدون إعادة تحميل، جداول ديناميكية) باستخدام PHP و Blade فقط، بدون كتابة تطبيق JavaScript منفصل.',
      'كل مكوّن Livewire عبارة عن كلاس PHP (يحمل الحالة والمنطق) + قالب Blade (يعرض الواجهة). عندما يتفاعل المستخدم، يرسل المتصفح طلب AJAX صغيرًا للخادم، فينفّذ الكلاس الفعل ويعيد HTML محدّثًا يدمجه Livewire في الصفحة.'
    ],
    why: [
      'لأن بناء SPA كامل بـ Vue أو React يعني مشروعين: API في Laravel وتطبيق JavaScript، مع مصادقة وتحقق وحالة مكررة في الطرفين.',
      'Livewire يبقيك داخل Laravel: نفس الـ Models و Policies و Validation و Blade، مع تفاعلية حديثة. مثالي لفرق PHP ولوحات التحكم والأنظمة الإدارية (ERP, CRM).'
    ],
    problem: [
      'بدون Livewire: إما صفحات تقليدية تعيد التحميل مع كل ضغطة، أو كتابة JavaScript يدوي (fetch + DOM) يصبح فوضويًا مع نمو الواجهة، أو SPA كامل بتكلفة تطوير مضاعفة.'
    ],
    internals: [
      'عند أول تحميل: يرسم Livewire المكوّن على الخادم كـ HTML عادي (جيد لـ SEO والسرعة)، ويضع معه "لقطة" (Snapshot) مشفّرة الحالة: قيم الخصائص العامة + checksum يمنع التلاعب.',
      'عند تفاعل (wire:click مثلًا): يرسل JavaScript الخاص بـ Livewire طلب POST يحتوي اللقطة + التحديثات + اسم الفعل. الخادم يعيد بناء الكلاس من اللقطة (Hydrate)، يطبّق التحديثات، ينفّذ الفعل، يعيد رسم Blade، ثم يحفظ الحالة الجديدة (Dehydrate) ويعيد HTML + لقطة جديدة.',
      'في المتصفح يقارن Livewire الـ HTML الجديد بالحالي (DOM Morphing) ويغيّر الأجزاء المختلفة فقط، فتبقى حالة الحقول والتركيز (focus) سليمة. Livewire 3 مبني فوق Alpine.js ويضمّنه تلقائيًا.'
    ],
    whereFits: 'يعمل Livewire في طبقة العرض (View Layer) بدلًا من أو بجانب Controllers التقليدية: يمكن أن يكون صفحة كاملة (Full-page Component) مربوطة بـ Route، أو مكوّنًا صغيرًا داخل قالب Blade عادي.',
    realWorld: 'شاشة "العملاء" في نظام CRM: حقل بحث يفلتر النتائج أثناء الكتابة، ترقيم صفحات، زر حذف بتأكيد، ونافذة تعديل — كل ذلك بملف PHP واحد وقالب Blade واحد.',
    terms: [
      { en: 'Component', ar: 'مكوّن' }, { en: 'Hydration / Dehydration', ar: 'إعادة البناء / الحفظ' },
      { en: 'Snapshot', ar: 'لقطة الحالة' }, { en: 'DOM Morphing', ar: 'دمج التغييرات في الصفحة' }
    ],
    interactiveDiagram: 'livewire-lifecycle',
    code: [
      {
        path: 'terminal', lang: 'bash', responsibility: 'تثبيت Livewire 3 وإنشاء أول مكوّن',
        code: `composer require livewire/livewire:^3.0
php artisan make:livewire Counter
# creates:
#   app/Livewire/Counter.php
#   resources/views/livewire/counter.blade.php`,
        notes: [
          { lines: '1', text: 'نثبّت الإصدار 3 صراحة. بدون ^3.0 سيُثبَّت Livewire 4 (الإصدار المستقر الحالي).' },
          { lines: '2', text: 'أمر Artisan يولّد الكلاس والقالب معًا.' }
        ]
      },
      {
        path: 'app/Livewire/Counter.php', lang: 'php', responsibility: 'يحمل الحالة (count) والأفعال (increment)',
        code: `<?php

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
        notes: [
          { lines: '3', text: 'Namespace الافتراضي لمكونات Livewire 3 هو App\\Livewire (في v2 كان App\\Http\\Livewire).' },
          { lines: '7', text: 'كل مكوّن يرث Livewire\\Component.' },
          { lines: '9', text: 'الخاصية العامة (public) تُرسل للمتصفح وتُحفظ بين الطلبات وتظهر في القالب كـ $count.' },
          { lines: '11-14', text: 'دالة عامة = فعل (Action) يمكن استدعاؤه من الواجهة.' },
          { lines: '16-19', text: 'render() تعيد القالب. تُستدعى بعد كل تحديث.' }
        ]
      },
      {
        path: 'resources/views/livewire/counter.blade.php', lang: 'blade', responsibility: 'الواجهة',
        code: `<div>
    <h2>العداد: {{ $count }}</h2>
    <button type="button" wire:click="increment">+1</button>
</div>`,
        notes: [
          { lines: '1', text: 'يجب أن يكون للمكوّن عنصر جذر واحد (Single root element).' },
          { lines: '3', text: 'wire:click يرسل طلبًا لتنفيذ increment() ثم يحدّث الصفحة.' }
        ]
      },
      {
        path: 'resources/views/welcome.blade.php', lang: 'blade', responsibility: 'استخدام المكوّن داخل صفحة',
        code: `<x-layouts.app>
    <livewire:counter />
</x-layouts.app>`,
        notes: [{ lines: '2', text: 'استدعاء المكوّن بوسم <livewire:اسم-المكوّن />. Livewire 3 يحقن الـ scripts والـ styles تلقائيًا.' }]
      }
    ],
    flow: [
      'المتصفح يطلب الصفحة → Laravel يرسم Counter بـ count = 0 ويرسل HTML + Snapshot.',
      'المستخدم يضغط +1 → Livewire JS يرسل POST يحتوي Snapshot واسم الفعل increment.',
      'الخادم: Hydrate (count = 0) → تنفيذ increment() → count = 1 → render().',
      'Dehydrate: لقطة جديدة + HTML جديد يعودان للمتصفح.',
      'Morph: يتغير النص "العداد: 1" فقط في الصفحة.'
    ],
    expected: 'عند الضغط على +1 يزداد الرقم بدون إعادة تحميل الصفحة، وفي تبويب Network ترى طلب POST إلى /livewire/update.',
    mistakes: [
      { wrong: 'وضع أكثر من عنصر جذر في قالب المكوّن.', fix: 'لفّ كل المحتوى داخل <div> واحد.' },
      { wrong: 'الاعتقاد أن الخصائص العامة سرية.', fix: 'كل public property تُرسل للمتصفح؛ لا تضع فيها أسرارًا، وراجع درس الأمان.' },
      { wrong: 'تخزين كائنات ضخمة أو Collections كبيرة في خصائص عامة.', fix: 'خزّن المعرّفات واحسب البيانات في render() أو Computed Property.' }
    ],
    security: [
      'كل خاصية عامة قابلة للتعديل من المتصفح؛ تحقّق دائمًا من الصلاحيات داخل الأفعال.',
      'Livewire يوقّع اللقطة بـ checksum ليمنع العبث بالحالة المحفوظة، لكنه لا يمنع المستخدم من إرسال قيم جديدة للخصائص — هذا دور التحقق والتفويض.'
    ],
    performance: [
      'كل تفاعل = طلب HTTP. استخدم wire:model المؤجَّل (الافتراضي) بدل .live حيث يمكن.',
      'الحالة تُرسل ذهابًا وإيابًا مع كل طلب، فحجم الخصائص العامة يؤثر مباشرة على الأداء.'
    ],
    exercise: {
      task: 'أضف زر "−1" وزر "تصفير" للعداد، وامنع أن يصبح العدد سالبًا.',
      hint: 'أضف دالتين decrement() و resetCount()، واستخدم max().',
      solution: {
        path: 'app/Livewire/Counter.php', lang: 'php',
        code: `public function decrement(): void
{
    $this->count = max(0, $this->count - 1);
}

public function resetCount(): void
{
    $this->count = 0;
}`
      },
      challenge: 'lw-counter'
    },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ماذا يحدث على الخادم عند الضغط على زر wire:click="save"؟', options: ['يُعاد تحميل الصفحة كاملة', 'يُعاد بناء المكوّن من اللقطة، يُنفذ save()، ثم يُعاد رسم القالب', 'يُنفذ JavaScript فقط في المتصفح', 'يُستدعى Controller تلقائيًا'], answer: 1, explanation: 'دورة الطلب: Hydrate → تطبيق التحديثات → تنفيذ الفعل → render → Dehydrate. هذا ما يجعل الحالة متاحة كأنها لم تُفقد بين الطلبات.' },
      { id: 'q2', type: 'tf', question: 'الخصائص العامة (public) في مكوّن Livewire مخفية عن المتصفح.', options: ['صح', 'خطأ'], answer: 1, explanation: 'تُرسل الخصائص العامة ضمن اللقطة إلى المتصفح ويمكن للمستخدم تغيير قيمها في الطلبات؛ لذلك لا تضع فيها بيانات حساسة وتحقق من الصلاحيات دائمًا.' },
      { id: 'q3', type: 'scenario', question: 'فريق من 3 مطوري Laravel يبني لوحة تحكم داخلية بجداول ونماذج كثيرة. ما الأنسب غالبًا؟', options: ['SPA بـ React مع API منفصل', 'Livewire + Blade', 'jQuery يدوي', 'صفحات ثابتة بدون تفاعل'], answer: 1, explanation: 'Livewire يمنح تفاعلية حديثة مع الإبقاء على كل المنطق في Laravel، فيقلل التكلفة لفريق PHP. يبقى React خيارًا جيدًا لتطبيقات تحتاج تفاعلًا معقدًا جدًا في المتصفح أو تطبيق موبايل يشارك الـ API.' }
    ],
    versionNotes: [
      { version: 'Livewire 4', text: 'الإصدار المستقر الحالي (منذ يناير 2026)، وحزمة البداية الرسمية في Laravel 12 تثبّته افتراضيًا. الأمر make:livewire ينشئ مكوّنًا بملف واحد (Single-File Component) بدلًا من كلاس + قالب، والمسارات تُعرَّف بـ Route::livewire(). المكونات بصيغة الكلاس ما زالت مدعومة بالكامل.', code: `php artisan make:livewire counter --class   # v3-style class component in v4
Route::livewire('/counter', Counter::class); // v4 recommended routing` }
    ]
  },

  'lw-components': {
    what: [
      'المكوّن هو وحدة مستقلة تجمع الحالة (خصائص) والسلوك (أفعال) والواجهة (قالب). يمكن أن يكون مكوّنًا مضمّنًا داخل صفحة، أو صفحة كاملة (Full-page Component) مرتبطة مباشرة بـ Route.',
      'دورة الحياة (Lifecycle) هي مجموعة دوال يستدعيها Livewire تلقائيًا في لحظات محددة: mount عند الإنشاء أول مرة، hydrate عند كل طلب لاحق، updating/updated عند تغير خاصية، rendering/rendered حول الرسم.'
    ],
    why: ['معرفة دورة الحياة تحدد أين تضع كل كود: التهيئة مرة واحدة في mount، رد الفعل على تغيير حقل في updatedX، والإعدادات المتكررة في boot.'],
    problem: ['خطأ شائع: وضع كود التهيئة في الـ constructor (لا يعمل في Livewire) أو في render (يُنفَّذ مع كل طلب فيعيد ضبط القيم).'],
    internals: [
      'mount() تُستدعى مرة واحدة فقط عند الإنشاء الأول، وتستقبل المعاملات الممرّرة للمكوّن أو معاملات الـ Route (مع Route Model Binding).',
      'في كل طلب لاحق: boot() ← hydrate() ← لكل خاصية متغيرة updating{Prop}() ثم updated{Prop}() ← الفعل ← rendering() ← render() ← rendered() ← dehydrate().',
      'الخصائص العامة تدعم: string, int, float, bool, array, null، و Eloquent Models و Collections و Carbon و Enums و Stringable. الكائنات المخصصة تحتاج Wireable.'
    ],
    whereFits: 'Full-page Component يحل محل Controller + View لصفحة واحدة؛ المكوّن المضمّن يُستخدم داخل أي قالب Blade.',
    realWorld: 'صفحة تعديل عميل: mount(Customer $customer) تملأ حقول النموذج من قاعدة البيانات مرة واحدة، و updatedEmail() تتحقق من البريد فور تغييره.',
    code: [
      {
        path: 'routes/web.php', lang: 'php', responsibility: 'ربط مكوّن صفحة كاملة بمسار',
        code: `<?php

use App\\Livewire\\Customers\\EditCustomer;
use Illuminate\\Support\\Facades\\Route;

Route::get('/customers/{customer}/edit', EditCustomer::class)
    ->middleware('auth')
    ->name('customers.edit');`,
        notes: [{ lines: '6', text: 'نمرر الكلاس مباشرة بدل Controller. {customer} يُحقن في mount() عبر Route Model Binding.' }]
      },
      {
        path: 'app/Livewire/Customers/EditCustomer.php', lang: 'php', responsibility: 'تحميل العميل، عرض النموذج، حفظ التعديلات',
        code: `<?php

namespace App\\Livewire\\Customers;

use App\\Models\\Customer;
use Livewire\\Attributes\\Layout;
use Livewire\\Attributes\\Title;
use Livewire\\Component;

#[Layout('components.layouts.app')]
#[Title('تعديل عميل')]
class EditCustomer extends Component
{
    public Customer $customer;

    public string $name = '';
    public string $email = '';

    public function mount(Customer $customer): void
    {
        $this->authorize('update', $customer);
        $this->customer = $customer;
        $this->name = $customer->name;
        $this->email = $customer->email;
    }

    public function updatedEmail(string $value): void
    {
        $this->email = strtolower(trim($value));
    }

    public function save(): void
    {
        $this->authorize('update', $this->customer);
        $validated = $this->validate([
            'name'  => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'unique:customers,email,' . $this->customer->id],
        ]);
        $this->customer->update($validated);
        session()->flash('status', 'تم الحفظ');
    }

    public function render()
    {
        return view('livewire.customers.edit-customer');
    }
}`,
        notes: [
          { lines: '10-11', text: 'خصائص PHP (Attributes) لتحديد الـ Layout وعنوان الصفحة. الـ Layout الافتراضي في v3 هو components.layouts.app.' },
          { lines: '14', text: 'خاصية Model: يحفظ Livewire معرّفها فقط ويعيد جلبه في كل طلب، ويمنع تغيير المعرّف من المتصفح.' },
          { lines: '19-25', text: 'mount: تهيئة لمرة واحدة. نتحقق من الصلاحية ثم نملأ الحقول.' },
          { lines: '27-30', text: 'updatedEmail: تُستدعى تلقائيًا بعد تغيّر $email (عند المزامنة مع الخادم).' },
          { lines: '34', text: 'نعيد التحقق من الصلاحية داخل الفعل أيضًا: الأفعال يمكن استدعاؤها مباشرة بطلبات مصطنعة.' },
          { lines: '35-38', text: 'validate() بقواعد مباشرة؛ نستثني العميل الحالي من قاعدة unique.' }
        ]
      },
      {
        path: 'resources/views/livewire/customers/edit-customer.blade.php', lang: 'blade', responsibility: 'نموذج التعديل',
        code: `<div>
    @if (session('status'))
        <p class="text-green-600">{{ session('status') }}</p>
    @endif

    <form wire:submit="save">
        <input type="text" wire:model="name">
        @error('name') <span>{{ $message }}</span> @enderror

        <input type="email" wire:model.blur="email">
        @error('email') <span>{{ $message }}</span> @enderror

        <button type="submit">حفظ</button>
    </form>
</div>`,
        notes: [
          { lines: '6', text: 'wire:submit يمنع الإرسال التقليدي ويستدعي save().' },
          { lines: '10', text: '.blur يزامن البريد عند مغادرة الحقل، فيُستدعى updatedEmail().' }
        ]
      }
    ],
    flow: [
      'GET /customers/5/edit → Route Model Binding يجلب Customer #5 → mount() → render().',
      'المستخدم يعدّل البريد ويغادر الحقل → طلب تحديث → hydrate → updatingEmail → updatedEmail → render.',
      'الضغط على "حفظ" → hydrate → save(): authorize → validate → update → render مع رسالة النجاح.'
    ],
    mistakes: [
      { wrong: 'وضع التهيئة في __construct().', fix: 'استخدم mount(). الـ constructor لا يستقبل معاملات المكوّن.' },
      { wrong: 'جلب البيانات وتعيينها لخصائص داخل render().', fix: 'render() تُنفذ مع كل طلب؛ مرّر البيانات للقالب كمتغيرات أو استخدم #[Computed].' },
      { wrong: 'التحقق من الصلاحية في mount() فقط.', fix: 'كرّر authorize() داخل كل فعل يغيّر بيانات.' }
    ],
    security: ['mount() لا تُستدعى إلا مرة؛ أي فعل لاحق يجب أن يتحقق من الصلاحيات بنفسه.', 'خصائص Models محمية من تغيير المعرّف، لكن الخصائص البسيطة (مثل $customerId كـ int) ليست محمية — استخدم #[Locked] لها.'],
    performance: ['خاصية Model تُعاد قراءتها من قاعدة البيانات في كل طلب. للقوائم الكبيرة استخدم Computed Properties بدل تخزين Collections.'],
    exercise: { task: 'حوّل صفحة "إنشاء منتج" إلى Full-page Component يستقبل category من الرابط (/categories/{category}/products/create) ويملأ category_id تلقائيًا.', hint: 'استخدم mount(Category $category) وخاصية #[Locked] public int $categoryId.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'كم مرة تُستدعى mount() خلال عمر المكوّن في الصفحة؟', options: ['مع كل طلب', 'مرة واحدة عند الإنشاء الأول', 'مرتين', 'عند كل render'], answer: 1, explanation: 'mount() للتهيئة الأولية فقط. في الطلبات اللاحقة يُعاد بناء المكوّن من اللقطة عبر hydrate() دون استدعاء mount().' },
      { id: 'q2', type: 'code', question: 'أي دالة تُستدعى تلقائيًا بعد تغيّر الخاصية $search؟', code: 'public string $search = \'\';', options: ['onSearch()', 'updatedSearch()', 'searchChanged()', 'watchSearch()'], answer: 1, explanation: 'Livewire يبحث عن دوال بالنمط updated{PropertyName} و updating{PropertyName}. الأولى بعد التغيير، والثانية قبله.' }
    ],
    versionNotes: [{ version: 'Livewire 4', text: 'مفتاح الإعداد layout أصبح component_layout، والقيمة الافتراضية layouts::app. الوسم <livewire:name> يجب أن يُغلق (<livewire:name />) لأن ما بعده يُعتبر Slot.' }]
  },

  'lw-wire-model': {
    what: ['wire:model يربط حقل إدخال في القالب بخاصية عامة في الكلاس (Two-way Data Binding). ما يكتبه المستخدم يصل للخاصية، وأي تغيير للخاصية في PHP يظهر في الحقل.'],
    why: ['يغنيك عن قراءة القيم يدويًا من الطلب أو كتابة JavaScript لمزامنة الحقول.'],
    problem: ['في Livewire 2 كان wire:model يرسل طلبًا مع كل حرف، مما يسبب ضغطًا على الخادم. Livewire 3 جعل الربط مؤجّلًا افتراضيًا: القيمة تُحفظ محليًا وتُرسل مع الطلب التالي (مثل الضغط على حفظ).'],
    internals: [
      'wire:model (افتراضي): يحدّث القيمة في المتصفح فقط، وتُرسل مع أول طلب لاحق.',
      'wire:model.live: يرسل طلبًا عند كل إدخال (مع debounce افتراضي 150ms). يمكن تخصيصه: .live.debounce.500ms أو .live.throttle.1s.',
      'wire:model.blur: يزامن عند مغادرة الحقل. wire:model.change: عند حدث change (مفيد للـ select). wire:model.number و .boolean لتحويل النوع.'
    ],
    whereFits: 'في قوالب Blade لمكونات Livewire: input, textarea, select, checkbox, radio، ويمكن ربطه بخاصيات متداخلة مثل form.title أو items.0.qty.',
    realWorld: 'بحث فوري في جدول منتجات: wire:model.live.debounce.400ms="search" يرسل طلبًا بعد توقف المستخدم عن الكتابة 400ms.',
    code: [{
      path: 'resources/views/livewire/product-filters.blade.php', lang: 'blade', responsibility: 'أنواع الربط المختلفة',
      code: `<div>
    {{-- deferred: synced on next request --}}
    <input type="text" wire:model="note">

    {{-- live search with debounce --}}
    <input type="search" wire:model.live.debounce.400ms="search" placeholder="بحث...">

    {{-- sync when the field loses focus --}}
    <input type="email" wire:model.blur="email">

    {{-- select: sync immediately on change --}}
    <select wire:model.live="status">
        <option value="">الكل</option>
        <option value="active">نشط</option>
        <option value="archived">مؤرشف</option>
    </select>

    {{-- checkbox bound to an array --}}
    @foreach ($categories as $category)
        <label wire:key="cat-{{ $category->id }}">
            <input type="checkbox" wire:model.live="selected" value="{{ $category->id }}">
            {{ $category->name }}
        </label>
    @endforeach
</div>`,
      notes: [
        { lines: '3', text: 'مؤجّل: لا طلب أثناء الكتابة.' },
        { lines: '6', text: 'طلب بعد 400ms من آخر حرف. مناسب للبحث.' },
        { lines: '9', text: 'مناسب للتحقق الفوري من حقل دون إثقال الخادم.' },
        { lines: '12', text: 'live على select معقول لأنه يتغير نادرًا.' },
        { lines: '20-23', text: 'checkboxes متعددة مرتبطة بمصفوفة public array $selected = []. wire:key ضروري داخل الحلقات.' }
      ]
    }, {
      path: 'app/Livewire/ProductFilters.php', lang: 'php', responsibility: 'الخصائص المرتبطة',
      code: `<?php

namespace App\\Livewire;

use App\\Models\\Category;
use Livewire\\Component;

class ProductFilters extends Component
{
    public string $note = '';
    public string $search = '';
    public string $email = '';
    public string $status = '';
    public array $selected = [];

    public function render()
    {
        return view('livewire.product-filters', [
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }
}`,
      notes: [{ lines: '10-14', text: 'كل حقل في القالب يقابله خاصية عامة بنوع مناسب. قيم checkboxes تصل كنصوص، فاحرص على التحويل عند الاستعلام.' }]
    }],
    flow: ['المستخدم يكتب في حقل البحث → ينتظر Livewire 400ms → يرسل التحديث search = "lap".', 'الخادم يحدّث $search ويستدعي updatedSearch إن وُجدت ثم render.', 'يعود HTML النتائج المفلترة ويُدمج.'],
    mistakes: [
      { wrong: 'استخدام .live على كل الحقول.', fix: 'اجعل .live للحقول التي تحتاج رد فعل فوري فقط.' },
      { wrong: 'نسيان wire:key داخل @foreach.', fix: 'أضف wire:key فريدًا لكل عنصر حتى يدمج Livewire DOM بشكل صحيح.' },
      { wrong: 'ربط wire:model بخاصية غير عامة (protected).', fix: 'الربط يعمل مع الخصائص العامة فقط.' }
    ],
    security: ['أي خاصية مرتبطة بـ wire:model يمكن للمستخدم إرسال أي قيمة لها؛ تحقق منها قبل استخدامها في الاستعلامات (مثلًا: status ضمن قائمة مسموحة).', 'لا تربط wire:model بحقول حساسة مثل role أو is_admin.'],
    performance: ['debounce يقلل الطلبات بشكل كبير في البحث.', 'الربط المؤجَّل (الافتراضي) هو الأفضل للنماذج الطويلة.'],
    exercise: { task: 'أنشئ حقل بحث live مع debounce 300ms وقائمة status، واطبع عدد النتائج تحت الحقل.', hint: 'احسب العدد داخل render() ومرّره للقالب.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'في Livewire 3، متى تُرسل قيمة <input wire:model="title"> إلى الخادم؟', options: ['مع كل حرف', 'مع الطلب التالي (مثل الضغط على زر)', 'عند تحميل الصفحة فقط', 'لا تُرسل أبدًا'], answer: 1, explanation: 'الربط في v3 مؤجَّل افتراضيًا لتقليل الطلبات. لتحديث فوري استخدم .live.' },
      { id: 'q2', type: 'scenario', question: 'حقل بحث يسبب 10 طلبات في الثانية أثناء الكتابة السريعة. الحل؟', options: ['wire:model.live.debounce.400ms', 'إزالة البحث', 'wire:model.number', 'تكبير الخادم'], answer: 0, explanation: 'debounce ينتظر توقف المستخدم قبل الإرسال، فيتحول عدد كبير من الطلبات إلى طلب واحد غالبًا.' }
    ],
    versionNotes: [{ version: 'Livewire 4.1', text: 'تغيّر سلوك .blur و .change: أصبحا يتحكمان أيضًا في توقيت مزامنة $wire. للحصول على سلوك v3 نفسه أضف .live.', code: `<!-- v3 -->  <input wire:model.blur="title">
<!-- v4.1 --> <input wire:model.live.blur="title">` }, { version: 'Livewire 4', text: 'wire:model على عنصر حاوٍ يستمع لأحداث العنصر نفسه فقط؛ لاستعادة سلوك v3 (أحداث العناصر الداخلية) استخدم .deep.' }]
  },

  'lw-actions': {
    what: ['الأفعال (Actions) هي دوال عامة في الكلاس تُستدعى من الواجهة: wire:click للأزرار، wire:submit للنماذج، wire:keydown للمفاتيح. وحالات التحميل (wire:loading) تعطي المستخدم مؤشرًا مرئيًا أثناء انتظار الخادم.'],
    why: ['تجربة المستخدم: الضغط المزدوج على "حفظ" دون مؤشر تحميل يسبب سجلات مكررة. wire:loading.attr="disabled" يحل ذلك.'],
    problem: ['بدون حالات تحميل يبدو التطبيق متجمدًا في الشبكات البطيئة، ويضغط المستخدم مرة أخرى.'],
    internals: [
      'يمكن تمرير معاملات: wire:click="delete({{ $post->id }})". تصل كقيم من المتصفح، فهي غير موثوقة.',
      'wire:loading يُظهر العنصر أثناء أي طلب للمكوّن؛ wire:target="save" يقصره على فعل معيّن. wire:loading.attr="disabled" يضيف خاصية، و wire:loading.class="opacity-50" يضيف كلاس، و wire:loading.remove يخفي العنصر.',
      'wire:confirm="هل أنت متأكد؟" يعرض تأكيدًا قبل تنفيذ الفعل. و wire:dirty يظهر عندما تختلف قيم الحقول عن آخر حالة على الخادم.'
    ],
    whereFits: 'في القالب لاستدعاء الأفعال، وفي الكلاس لتنفيذ منطق العمل (غالبًا باستدعاء Service أو Action class).',
    realWorld: 'جدول طلبات: زر "حذف" بتأكيد، وزر "تصدير" يعطّل نفسه ويظهر "جاري التصدير..." أثناء العمل.',
    code: [{
      path: 'app/Livewire/Posts/PostTable.php', lang: 'php', responsibility: 'أفعال الجدول: حذف ونشر',
      code: `<?php

namespace App\\Livewire\\Posts;

use App\\Models\\Post;
use Livewire\\Component;

class PostTable extends Component
{
    public function delete(int $postId): void
    {
        $post = Post::findOrFail($postId);
        $this->authorize('delete', $post);
        $post->delete();
    }

    public function publish(Post $post): void
    {
        $this->authorize('update', $post);
        $post->update(['published_at' => now()]);
    }

    public function render()
    {
        return view('livewire.posts.post-table', [
            'posts' => Post::latest()->limit(20)->get(),
        ]);
    }
}`,
      notes: [
        { lines: '10-15', text: 'المعامل يأتي من المتصفح (قد يُعدَّل)؛ لذلك findOrFail ثم authorize قبل الحذف.' },
        { lines: '17', text: 'يمكن Type-hint لـ Model فيحوّل Livewire المعرّف إلى Post تلقائيًا (Implicit Model Binding للأفعال).' }
      ]
    }, {
      path: 'resources/views/livewire/posts/post-table.blade.php', lang: 'blade', responsibility: 'الأزرار وحالات التحميل',
      code: `<div>
    <div wire:loading.delay class="text-sm">جاري التحديث...</div>

    <table>
        @foreach ($posts as $post)
            <tr wire:key="post-{{ $post->id }}">
                <td>{{ $post->title }}</td>
                <td>
                    <button type="button"
                        wire:click="publish({{ $post->id }})"
                        wire:loading.attr="disabled"
                        wire:target="publish({{ $post->id }})">نشر</button>

                    <button type="button"
                        wire:click="delete({{ $post->id }})"
                        wire:confirm="حذف المقال نهائيًا؟">حذف</button>
                </td>
            </tr>
        @endforeach
    </table>
</div>`,
      notes: [
        { lines: '2', text: '.delay يُظهر المؤشر فقط إن طال الطلب (أكثر من ~200ms) لتجنب الوميض.' },
        { lines: '10-12', text: 'wire:target بنفس التوقيع يجعل التعطيل خاصًا بهذا الزر فقط.' },
        { lines: '16', text: 'wire:confirm يعرض تأكيد المتصفح قبل الاستدعاء.' }
      ]
    }],
    flow: ['ضغط "حذف" → تأكيد → طلب بالفعل delete(12).', 'الخادم: findOrFail → authorize → delete → render.', 'الصف يختفي بعد الدمج.'],
    mistakes: [
      { wrong: 'حذف السجل بالمعرّف القادم دون authorize.', fix: 'كل فعل يقبل معرّفًا يجب أن يتحقق من ملكية/صلاحية المستخدم.' },
      { wrong: 'wire:loading بدون wire:target في مكوّن به أفعال كثيرة.', fix: 'حدّد الفعل المستهدف حتى لا تظهر مؤشرات غير مرتبطة.' },
      { wrong: 'استخدام <button> داخل form بدون type="button" لأفعال غير الإرسال.', fix: 'الأزرار داخل النماذج افتراضيًا submit؛ حدّد type.' }
    ],
    security: ['الأفعال نقاط وصول (Endpoints) عامة فعليًا: أي دالة public يمكن استدعاؤها. اجعل الدوال المساعدة protected أو private.', 'لا تثق بالمعاملات؛ استخدم Policies.'],
    performance: ['ادمج الأفعال المتتالية في فعل واحد عند الإمكان.', 'استخدم wire:loading.delay لتجنب وميض المؤشرات في الطلبات السريعة.'],
    exercise: { task: 'أضف زر "أرشفة" يعطّل نفسه أثناء التنفيذ ويظهر نص "جاري الأرشفة"، ويعمل فقط لصاحب المقال.', challenge: 'lw-authorize-action' },
    quiz: [
      { id: 'q1', type: 'tf', question: 'الدالة protected في مكوّن Livewire يمكن استدعاؤها عبر wire:click.', options: ['صح', 'خطأ'], answer: 1, explanation: 'الأفعال القابلة للاستدعاء من المتصفح هي الدوال العامة فقط، لذلك اجعل الدوال الداخلية protected/private لتقليل سطح الهجوم.' },
      { id: 'q2', type: 'mcq', question: 'كيف تُظهر مؤشر تحميل لزر save فقط؟', options: ['wire:loading', 'wire:loading wire:target="save"', 'wire:dirty', 'wire:poll'], answer: 1, explanation: 'wire:target يقصر حالة التحميل على فعل/خاصية بعينها.' }
    ]
  },

  'lw-validation-forms': {
    what: ['Livewire يستخدم نظام تحقق Laravel نفسه. يمكن تعريف القواعد بخاصية #[Validate] فوق كل خاصية، أو بدالة rules()، ثم استدعاء $this->validate().', 'كائنات النماذج (Form Objects) — ميزة في v3 — تفصل حقول النموذج وقواعده في كلاس مستقل يرث Livewire\\Form، فيبقى المكوّن نظيفًا ويمكن إعادة استخدام النموذج بين الإنشاء والتعديل.'],
    why: ['النماذج الكبيرة (عميل بـ 15 حقلًا) تجعل المكوّن مزدحمًا. Form Object ينقل الحقول والقواعد ومنطق الحفظ لمكان واحد قابل للاختبار.'],
    problem: ['تكرار نفس القواعد في CreateCustomer و EditCustomer، ومكونات من مئات الأسطر.'],
    internals: ['#[Validate] مع wire:model.live أو .blur يتحقق فور تحديث الخاصية (Real-time validation). $this->validate() يتحقق من كل القواعد ويرمي ValidationException تُعرض عبر @error.', 'Form Object يُعامَل كخاصية عامة متداخلة: wire:model="form.name"، والأخطاء بمفاتيح form.name.'],
    whereFits: 'app/Livewire/Forms/ للنماذج، والمكوّن يحتفظ بخاصية public CustomerForm $form.',
    realWorld: 'نموذج عميل مشترك بين صفحة الإنشاء والتعديل في CRM.',
    code: [{
      path: 'app/Livewire/Forms/CustomerForm.php', lang: 'php', responsibility: 'الحقول والقواعد والحفظ',
      code: `<?php

namespace App\\Livewire\\Forms;

use App\\Models\\Customer;
use Illuminate\\Validation\\Rule;
use Livewire\\Attributes\\Validate;
use Livewire\\Form;

class CustomerForm extends Form
{
    public ?Customer $customer = null;

    #[Validate('required|string|min:3|max:120')]
    public string $name = '';

    public string $email = '';

    #[Validate('nullable|string|max:20')]
    public ?string $phone = null;

    protected function rules(): array
    {
        return [
            'email' => ['required', 'email', Rule::unique('customers', 'email')->ignore($this->customer)],
        ];
    }

    public function setCustomer(Customer $customer): void
    {
        $this->customer = $customer;
        $this->fill($customer->only(['name', 'email', 'phone']));
    }

    public function store(): Customer
    {
        $this->validate();
        $customer = Customer::create($this->only(['name', 'email', 'phone']));
        $this->reset();
        return $customer;
    }

    public function update(): void
    {
        $this->validate();
        $this->customer->update($this->only(['name', 'email', 'phone']));
    }
}`,
      notes: [
        { lines: '10', text: 'أنشئه بـ php artisan livewire:form CustomerForm.' },
        { lines: '14-15', text: 'قاعدة ثابتة بخاصية PHP Attribute.' },
        { lines: '22-27', text: 'القواعد الديناميكية (تعتمد على العميل الحالي) توضع في rules(). ignore() يستثني السجل عند التعديل.' },
        { lines: '32', text: 'fill() تملأ عدة خصائص من مصفوفة.' },
        { lines: '38', text: 'only() تعيد قيم الحقول المحددة فقط — لا تمرر كل الخصائص (مثل customer) لـ create.' }
      ]
    }, {
      path: 'app/Livewire/Customers/CreateCustomer.php', lang: 'php', responsibility: 'مكوّن رفيع يستخدم النموذج',
      code: `<?php

namespace App\\Livewire\\Customers;

use App\\Livewire\\Forms\\CustomerForm;
use Livewire\\Component;

class CreateCustomer extends Component
{
    public CustomerForm $form;

    public function save()
    {
        $this->authorize('create', \\App\\Models\\Customer::class);
        $customer = $this->form->store();
        session()->flash('status', 'تمت إضافة العميل');
        return $this->redirectRoute('customers.show', $customer, navigate: true);
    }

    public function render()
    {
        return view('livewire.customers.create-customer');
    }
}`,
      notes: [{ lines: '10', text: 'يُهيأ النموذج تلقائيًا.' }, { lines: '17', text: 'redirectRoute مع navigate: true يستخدم wire:navigate للانتقال بدون إعادة تحميل كاملة.' }]
    }, {
      path: 'resources/views/livewire/customers/create-customer.blade.php', lang: 'blade', responsibility: 'الحقول المتداخلة',
      code: `<form wire:submit="save">
    <input type="text" wire:model.blur="form.name">
    @error('form.name') <p>{{ $message }}</p> @enderror

    <input type="email" wire:model="form.email">
    @error('form.email') <p>{{ $message }}</p> @enderror

    <button type="submit" wire:loading.attr="disabled">حفظ</button>
</form>`,
      notes: [{ lines: '2', text: 'مع #[Validate] و .blur يظهر خطأ الاسم فور مغادرة الحقل.' }, { lines: '3', text: 'مفتاح الخطأ يتضمن اسم الخاصية form.' }]
    }],
    flow: ['المستخدم يغادر حقل الاسم → تحديث form.name → تحقق فوري من قاعدة #[Validate].', 'الضغط على حفظ → authorize → form->store(): validate كل القواعد → create → reset.', 'إعادة توجيه لصفحة العميل.'],
    mistakes: [
      { wrong: 'Customer::create($this->form->all()) مع وجود خصائص إضافية في النموذج.', fix: 'استخدم only([...]) لتحديد الحقول صراحة.' },
      { wrong: 'وضع قاعدة unique ثابتة في #[Validate] للتعديل.', fix: 'القواعد التي تعتمد على السياق في rules() مع ignore().' }
    ],
    security: ['التحقق في الخادم إلزامي حتى لو أضفت تحققًا في المتصفح.', 'اجعل الـ Model في الموديل محميًا بـ $fillable وتمرير الحقول المحددة فقط.'],
    performance: ['التحقق الفوري (.blur) أفضل من .live للنماذج: نفس الفائدة بطلبات أقل.'],
    exercise: { task: 'استخدم CustomerForm نفسه في مكوّن EditCustomer عبر setCustomer() في mount().' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'أين تضع قاعدة unique التي تستثني السجل الحالي عند التعديل؟', options: ['في #[Validate] كنص ثابت', 'في دالة rules() باستخدام Rule::unique()->ignore()', 'في القالب', 'لا حاجة لها'], answer: 1, explanation: 'القواعد الديناميكية تحتاج كودًا يُنفَّذ وقت التشغيل، و PHP Attributes لا تقبل إلا قيمًا ثابتة.' },
      { id: 'q2', type: 'mcq', question: 'كيف تعرض خطأ حقل name داخل Form Object اسمه form؟', options: ["@error('name')", "@error('form.name')", "@error('form->name')", "{{ $errors->name }}"], answer: 1, explanation: 'مفاتيح الأخطاء تتبع مسار الخاصية المتداخلة: form.name.' }
    ]
  },

  'lw-computed': {
    what: ['الخاصية المحسوبة (Computed Property) دالة عليها #[Computed] تُستدعى في القالب كخاصية: $this->posts أو $this->posts في PHP. نتيجتها تُخزَّن مؤقتًا خلال الطلب الواحد ولا تُرسل للمتصفح.'],
    why: ['لتجنب تخزين Collections ضخمة في خصائص عامة (تُرسل وتُستقبل مع كل طلب) ولتجنب تكرار الاستعلام إذا استُخدمت القيمة عدة مرات في القالب.'],
    problem: ['public Collection $orders تحتوي 500 طلب تجعل كل تفاعل بطيئًا لأن البيانات كلها تُسلسل في اللقطة.'],
    internals: ['Livewire يخزن ناتج الدالة في الذاكرة لمدة الطلب الحالي فقط (memoization). يمكن تخزينها عبر الطلبات بـ #[Computed(persist: true)] (في Cache لنفس المكوّن) أو لكل المكونات بـ #[Computed(cache: true)].', 'لإبطال القيمة خلال الطلب: unset($this->posts).'],
    whereFits: 'لأي بيانات مشتقة من الخصائص العامة: نتائج البحث، الإحصاءات، القوائم المنسدلة.',
    realWorld: 'لوحة إحصاءات: totalRevenue و ordersCount تُحسب مرة واحدة لكل طلب حتى لو عُرضت في عدة أماكن.',
    code: [{
      path: 'app/Livewire/Orders/OrderList.php', lang: 'php', responsibility: 'استعلام محسوب يعتمد على البحث',
      code: `<?php

namespace App\\Livewire\\Orders;

use App\\Models\\Order;
use Livewire\\Attributes\\Computed;
use Livewire\\Component;

class OrderList extends Component
{
    public string $search = '';

    #[Computed]
    public function orders()
    {
        return Order::query()
            ->with('customer:id,name')
            ->when($this->search, fn ($q) => $q->where('reference', 'like', "%{$this->search}%"))
            ->latest()
            ->limit(50)
            ->get();
    }

    #[Computed(persist: true, seconds: 300)]
    public function statusCounts(): array
    {
        return Order::selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status')
            ->all();
    }

    public function render()
    {
        return view('livewire.orders.order-list');
    }
}`,
      notes: [
        { lines: '13-22', text: 'تُستدعى في القالب $this->orders. لا تُخزَّن في اللقطة.' },
        { lines: '17', text: 'Eager loading للعميل مع أعمدة محددة لتجنب N+1.' },
        { lines: '24', text: 'persist: تبقى القيمة مخزنة 5 دقائق عبر الطلبات لهذا المكوّن.' }
      ]
    }, {
      path: 'resources/views/livewire/orders/order-list.blade.php', lang: 'blade', responsibility: 'استخدام الخاصية المحسوبة',
      code: `<div>
    <input wire:model.live.debounce.300ms="search">
    <p>عدد النتائج: {{ $this->orders->count() }}</p>
    @foreach ($this->orders as $order)
        <div wire:key="o-{{ $order->id }}">{{ $order->reference }} — {{ $order->customer->name }}</div>
    @endforeach
</div>`,
      notes: [{ lines: '3-4', text: 'استُخدمت مرتين لكن الاستعلام يُنفذ مرة واحدة فقط في هذا الطلب. لاحظ $this-> في القالب.' }]
    }],
    flow: ['render → القالب يصل $this->orders → تنفيذ الاستعلام وتخزينه.', 'الاستخدام الثاني في القالب يعيد نفس النتيجة بدون استعلام.', 'نهاية الطلب: تُرمى القيمة (ما لم يكن persist/cache).'],
    mistakes: [
      { wrong: 'كتابة $orders بدل $this->orders في القالب.', fix: 'الخصائص المحسوبة تُصل عبر $this-> في القالب.' },
      { wrong: 'cache: true لبيانات خاصة بالمستخدم.', fix: 'cache مشترك بين كل المستخدمين؛ استخدم persist أو أضف مفتاحًا خاصًا (key).' }
    ],
    security: ['البيانات المحسوبة لا تُرسل في اللقطة، لكنها تظهر في HTML؛ طبّق نفس قيود الصلاحيات على الاستعلام.'],
    performance: ['أفضل بديل لتخزين القوائم في خصائص عامة.', 'persist مفيد للإحصاءات المكلفة التي لا تتغير كل ثانية.'],
    exercise: { task: 'حوّل public $products (Collection) في مكوّن قديم إلى #[Computed] وقِس حجم الطلب قبل وبعد في DevTools.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'أين تُخزَّن نتيجة #[Computed] الافتراضية؟', options: ['في اللقطة المرسلة للمتصفح', 'في الذاكرة لمدة الطلب الحالي فقط', 'في قاعدة البيانات', 'في localStorage'], answer: 1, explanation: 'الافتراضي memoization داخل الطلب. استخدم persist أو cache للتخزين عبر الطلبات.' },
      { id: 'q2', type: 'tf', question: 'تخزين Collection من 1000 سجل في خاصية public يبطئ كل تفاعل.', options: ['صح', 'خطأ'], answer: 0, explanation: 'الخصائص العامة تُسلسل وتُرسل وتُستقبل مع كل طلب، فيكبر حجم الحمولة وزمن المعالجة.' }
    ]
  },

  'lw-events': {
    what: ['الأحداث (Events) طريقة تواصل بين مكونات Livewire المنفصلة، وبين Livewire و Alpine/JavaScript. مكوّن يرسل حدثًا بـ $this->dispatch()، ومكوّن آخر يستمع له بـ #[On(\'event-name\')].'],
    why: ['المكونات المستقلة لا ترى خصائص بعضها. عند إضافة منتج في نافذة، تحتاج قائمة المنتجات لإعادة التحديث — الحدث يربطهما دون اقتران مباشر (Loose Coupling).'],
    problem: ['بدون أحداث: إعادة تحميل الصفحة كاملة أو دمج كل شيء في مكوّن عملاق.'],
    internals: ['dispatch() يضيف الحدث لاستجابة الطلب؛ في المتصفح يطلقه Livewire كحدث DOM على window، فتلتقطه كل المكونات المستمعة وترسل طلبات تحديث خاصة بها.', 'يمكن التوجيه: ->to(PostList::class) لمكوّن محدد، ->self() للمكوّن نفسه. ومن القالب: wire:click="$dispatch(\'open-modal\', { id: 5 })". ومن Alpine: x-on:post-created.window="...".'],
    whereFits: 'بين المكونات الشقيقة أو بين الأب والابن، وللإشعارات (Toast) العامة.',
    realWorld: 'مكوّن CreateTask يرسل task-created، فتحدّث TaskList نفسها، ويعرض مكوّن Toast رسالة نجاح.',
    code: [{
      path: 'app/Livewire/Tasks/CreateTask.php', lang: 'php', responsibility: 'إرسال الحدث بعد الحفظ',
      code: `<?php

namespace App\\Livewire\\Tasks;

use App\\Models\\Task;
use Livewire\\Attributes\\Validate;
use Livewire\\Component;

class CreateTask extends Component
{
    #[Validate('required|string|max:200')]
    public string $title = '';

    public function save(): void
    {
        $this->validate();
        $task = auth()->user()->tasks()->create(['title' => $this->title]);
        $this->reset('title');

        $this->dispatch('task-created', id: $task->id);
        $this->dispatch('notify', message: 'تمت إضافة المهمة');
    }

    public function render()
    {
        return view('livewire.tasks.create-task');
    }
}`,
      notes: [{ lines: '20', text: 'معاملات مسماة (named arguments) تصل للمستمع بنفس الأسماء.' }, { lines: '21', text: 'حدث عام يلتقطه Alpine لعرض رسالة.' }]
    }, {
      path: 'app/Livewire/Tasks/TaskList.php', lang: 'php', responsibility: 'الاستماع وإعادة الرسم',
      code: `<?php

namespace App\\Livewire\\Tasks;

use Livewire\\Attributes\\On;
use Livewire\\Component;

class TaskList extends Component
{
    public ?int $highlightId = null;

    #[On('task-created')]
    public function refreshList(int $id): void
    {
        $this->highlightId = $id;
    }

    public function render()
    {
        return view('livewire.tasks.task-list', [
            'tasks' => auth()->user()->tasks()->latest()->get(),
        ]);
    }
}`,
      notes: [{ lines: '12-16', text: 'المستمع يُستدعى كفعل، ثم يُعاد رسم المكوّن تلقائيًا فتظهر المهمة الجديدة.' }]
    }, {
      path: 'resources/views/components/toast.blade.php', lang: 'blade', responsibility: 'إشعار بـ Alpine يستمع للحدث',
      code: `<div x-data="{ show: false, message: '' }"
     x-on:notify.window="message = $event.detail.message; show = true; setTimeout(() => show = false, 3000)"
     x-show="show" x-transition>
    <span x-text="message"></span>
</div>`,
      notes: [{ lines: '2', text: 'أحداث Livewire تُطلق على window؛ البيانات في $event.detail.' }]
    }],
    flow: ['save() → إنشاء المهمة → dispatch(task-created) و dispatch(notify).', 'المتصفح يطلق الحدثين على window.', 'TaskList يرسل طلبًا لـ refreshList(id) ثم يعيد الرسم؛ Alpine يعرض الإشعار محليًا.'],
    mistakes: [
      { wrong: 'استخدام $this->emit() من Livewire 2.', fix: 'في v3 أصبحت $this->dispatch().' },
      { wrong: 'الاعتماد على الحدث لتمرير بيانات حساسة.', fix: 'مرّر معرّفات فقط وأعد الجلب مع التحقق في المستمع.' }
    ],
    security: ['المستمعون أفعال قابلة للاستدعاء؛ يمكن لأي أحد إطلاق الحدث من المتصفح بمعاملات مزيفة، فتحقق داخل المستمع.'],
    performance: ['كل مكوّن مستمع يرسل طلبًا؛ حدث يلتقطه 20 مكوّنًا = 20 طلب (تُدمج غالبًا في طلب واحد لكنها 20 render). استخدم ->to() عند الإمكان.'],
    exercise: { task: 'أرسل حدث task-deleted من زر الحذف، واجعل عداد المهام في الشريط العلوي (مكوّن منفصل) يتحدث.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ما مكافئ $this->emit() من v2 في Livewire 3؟', options: ['$this->fire()', '$this->dispatch()', '$this->broadcast()', '$this->event()'], answer: 1, explanation: 'Livewire 3 وحّد الأحداث تحت dispatch، والاستماع بـ #[On] بدلًا من $listeners (التي ما زالت مدعومة).' },
      { id: 'q2', type: 'tf', question: 'المستمع #[On] لا يحتاج تحققًا من الصلاحيات لأن الحدث يأتي من الخادم.', options: ['صح', 'خطأ'], answer: 1, explanation: 'الحدث يُطلق في المتصفح ويمكن تزويره؛ المستمع فعل عام كأي فعل آخر.' }
    ]
  },

  'lw-search-pagination': {
    what: ['دمج الترقيم (WithPagination) والبحث والفلاتر والترتيب في مكوّن واحد، مع حفظ الحالة في رابط الصفحة عبر #[Url] حتى يمكن مشاركتها أو الرجوع إليها.'],
    why: ['أكثر شاشة متكررة في أي نظام إداري. وحفظ الحالة في الرابط يجعل زر الرجوع وإعادة التحميل والمشاركة تعمل كما يتوقع المستخدم.'],
    problem: ['بحث لا يعيد الترقيم للصفحة الأولى فيظهر "لا نتائج" لأن المستخدم في الصفحة 7. وترتيب بعمود يرسله المستخدم مباشرة لـ orderBy يفتح باب حقن.'],
    internals: ['WithPagination يجعل paginate() يعمل بدون إعادة تحميل، ويضيف ?page= للرابط. resetPage() يعيد للصفحة الأولى.', '#[Url] يربط الخاصية بمعامل في الرابط؛ as لتغيير الاسم، history: true لإضافة حالة في سجل المتصفح، except لإخفاء القيمة الافتراضية.'],
    whereFits: 'Full-page Component لشاشات القوائم.',
    realWorld: 'شاشة المنتجات: /products?q=lap&status=active&sort=price&dir=asc&page=2.',
    code: [{
      path: 'app/Livewire/Products/ProductIndex.php', lang: 'php', responsibility: 'البحث والفلترة والترتيب الآمن والترقيم',
      code: `<?php

namespace App\\Livewire\\Products;

use App\\Models\\Product;
use Livewire\\Attributes\\Url;
use Livewire\\Component;
use Livewire\\WithPagination;

class ProductIndex extends Component
{
    use WithPagination;

    private const SORTABLE = ['name', 'price', 'created_at'];

    #[Url(as: 'q', except: '')]
    public string $search = '';

    #[Url(except: '')]
    public string $status = '';

    #[Url]
    public string $sort = 'created_at';

    #[Url]
    public string $dir = 'desc';

    public int $perPage = 15;

    public function updating($property): void
    {
        if (in_array($property, ['search', 'status', 'perPage'], true)) {
            $this->resetPage();
        }
    }

    public function sortBy(string $column): void
    {
        if (! in_array($column, self::SORTABLE, true)) {
            return;
        }
        $this->dir = $this->sort === $column && $this->dir === 'asc' ? 'desc' : 'asc';
        $this->sort = $column;
    }

    public function render()
    {
        $sort = in_array($this->sort, self::SORTABLE, true) ? $this->sort : 'created_at';
        $dir = $this->dir === 'asc' ? 'asc' : 'desc';

        $products = Product::query()
            ->with('category:id,name')
            ->when($this->search, fn ($q) => $q->where(fn ($q) => $q
                ->where('name', 'like', "%{$this->search}%")
                ->orWhere('sku', $this->search)))
            ->when($this->status, fn ($q) => $q->where('status', $this->status))
            ->orderBy($sort, $dir)
            ->paginate(min($this->perPage, 100));

        return view('livewire.products.product-index', compact('products'));
    }
}`,
      notes: [
        { lines: '12', text: 'يفعّل الترقيم التفاعلي.' },
        { lines: '14', text: 'قائمة بيضاء (Whitelist) للأعمدة القابلة للترتيب.' },
        { lines: '16-17', text: 'يظهر في الرابط كـ ?q= ويختفي عند الفراغ.' },
        { lines: '30-35', text: 'updating() العامة تُستدعى لأي خاصية؛ نعيد للصفحة 1 عند تغيير البحث أو الفلتر.' },
        { lines: '48-49', text: 'نتحقق مرة أخرى في render لأن sort و dir يمكن تعديلهما من الرابط مباشرة.' },
        { lines: '53-55', text: 'where متداخلة (مجمّعة بقوسين) حتى لا يتجاوز orWhere فلتر status.' },
        { lines: '58', text: 'حد أعلى لعدد العناصر حتى لا يطلب أحد 100000 صف.' }
      ]
    }, {
      path: 'resources/views/livewire/products/product-index.blade.php', lang: 'blade', responsibility: 'الجدول ورؤوس الترتيب',
      code: `<div>
    <input type="search" wire:model.live.debounce.400ms="search" placeholder="اسم أو SKU">
    <select wire:model.live="status">
        <option value="">كل الحالات</option>
        <option value="active">نشط</option>
        <option value="draft">مسودة</option>
    </select>

    <table>
        <thead>
            <tr>
                <th><button wire:click="sortBy('name')">الاسم</button></th>
                <th><button wire:click="sortBy('price')">السعر {{ $sort === 'price' ? ($dir === 'asc' ? '↑' : '↓') : '' }}</button></th>
            </tr>
        </thead>
        <tbody wire:loading.class="opacity-50">
            @forelse ($products as $product)
                <tr wire:key="p-{{ $product->id }}">
                    <td>{{ $product->name }}</td>
                    <td>{{ number_format($product->price, 2) }}</td>
                </tr>
            @empty
                <tr><td colspan="2">لا توجد نتائج</td></tr>
            @endforelse
        </tbody>
    </table>

    {{ $products->links() }}
</div>`,
      notes: [{ lines: '16', text: 'تعتيم الجدول أثناء التحميل.' }, { lines: '28', text: 'روابط الترقيم تعمل تلقائيًا مع WithPagination.' }]
    }],
    flow: ['زيارة /products?q=lap&page=2 → #[Url] يملأ search و page.', 'الكتابة في البحث → updating(search) → resetPage → render بالاستعلام الجديد.', 'الرابط يتحدّث تلقائيًا ليعكس الحالة.'],
    mistakes: [
      { wrong: 'orderBy($this->sort) مباشرة.', fix: 'قائمة بيضاء للأعمدة؛ أسماء الأعمدة لا تُمرَّر كـ bindings في SQL.' },
      { wrong: 'نسيان resetPage عند البحث.', fix: 'استخدم updating/updatedSearch لاستدعاء resetPage.' },
      { wrong: "where('a')->orWhere('b')->where('status') بدون تجميع.", fix: 'لفّ شروط OR داخل where(fn ...) لتجنب نتائج خاطئة.' }
    ],
    security: ['معاملات الرابط مدخلات مستخدم: تحقق من sort و dir و perPage.', 'استخدم LIKE مع bindings (كما في المثال) وليس دمج نصوص في whereRaw.'],
    performance: ['أضف فهرسًا على الأعمدة المستخدمة في الفلترة والترتيب.', "LIKE '%term%' لا يستخدم فهرس B-Tree؛ للبحث النصي الكبير استخدم Full-Text أو Laravel Scout.", 'simplePaginate() أسرع إن لم تحتج العدد الكلي.'],
    exercise: { task: 'أضف فلتر "التصنيف" و "نطاق السعر" (min/max) مع حفظهما في الرابط.', challenge: 'lw-safe-sort' },
    quiz: [
      { id: 'q1', type: 'scenario', question: 'المستخدم في الصفحة 5 ويكتب في البحث فيرى "لا توجد نتائج" رغم وجودها. السبب؟', options: ['خطأ في LIKE', 'لم يُعد الترقيم للصفحة الأولى', 'الفهرس مفقود', 'debounce'], answer: 1, explanation: 'النتائج المفلترة أقل من 5 صفحات؛ يجب استدعاء resetPage() عند تغيير البحث.' },
      { id: 'q2', type: 'code', question: 'ما المشكلة الأمنية هنا؟', code: "->orderBy($this->sort, $this->dir)", options: ['لا شيء', 'sort و dir قادمان من المستخدم ويُستخدمان كأسماء أعمدة دون قائمة بيضاء', 'orderBy بطيء', 'يجب استخدام sortBy'], answer: 1, explanation: 'Laravel يقيّد بعض المدخلات، لكن الممارسة الصحيحة قائمة بيضاء للأعمدة وتقييد الاتجاه بقيمتين.' }
    ]
  },

  'lw-file-uploads': {
    what: ['WithFileUploads يتيح رفع الملفات مع wire:model على input[type=file]. الملف يُرفع أولًا كـ "ملف مؤقت" إلى livewire-tmp، ثم تنقله أنت إلى مكانه الدائم عند الحفظ.'],
    why: ['يتيح معاينة الصورة قبل الحفظ، وعرض شريط تقدم، والتحقق الفوري من النوع والحجم.'],
    problem: ['رفع الملف مع النموذج دفعة واحدة يعني انتظارًا طويلًا عند الضغط على حفظ وعدم وجود معاينة.'],
    internals: ['عند اختيار ملف: يطلب Livewire رابطًا موقّعًا ويرفع الملف إلى قرص مؤقت (افتراضيًا default disk في مجلد livewire-tmp)، وتصبح الخاصية كائن TemporaryUploadedFile.', 'temporaryUrl() تعطي رابط معاينة للصور. store() أو storeAs() تنقل الملف للتخزين الدائم. الملفات المؤقتة الأقدم من 24 ساعة تُنظَّف تلقائيًا.', 'أحداث المتصفح: livewire-upload-start, livewire-upload-progress (detail.progress), livewire-upload-finish, livewire-upload-error.'],
    whereFits: 'صور المنتجات، المرفقات، صور الملف الشخصي.',
    realWorld: 'رفع صورة منتج مع معاينة وشريط تقدم، والتحقق أنها صورة أقل من 2MB.',
    code: [{
      path: 'app/Livewire/Products/ProductImage.php', lang: 'php', responsibility: 'رفع صورة والتحقق والحفظ',
      code: `<?php

namespace App\\Livewire\\Products;

use App\\Models\\Product;
use Livewire\\Attributes\\Validate;
use Livewire\\Component;
use Livewire\\WithFileUploads;

class ProductImage extends Component
{
    use WithFileUploads;

    public Product $product;

    #[Validate('required|image|mimes:jpg,jpeg,png,webp|max:2048')]
    public $photo;

    public function save(): void
    {
        $this->authorize('update', $this->product);
        $this->validate();

        $path = $this->photo->store(path: 'products', options: 'public');
        $this->product->update(['image_path' => $path]);

        $this->reset('photo');
    }

    public function render()
    {
        return view('livewire.products.product-image');
    }
}`,
      notes: [
        { lines: '12', text: 'الـ trait ضروري لدعم رفع الملفات.' },
        { lines: '16', text: 'max بالكيلوبايت (2048 = 2MB). image + mimes يتحقق من المحتوى والامتداد.' },
        { lines: '24', text: 'store() ينقل الملف إلى storage/app/public/products باسم عشوائي آمن ويعيد المسار.' }
      ]
    }, {
      path: 'resources/views/livewire/products/product-image.blade.php', lang: 'blade', responsibility: 'معاينة وشريط تقدم',
      code: `<form wire:submit="save"
      x-data="{ uploading: false, progress: 0 }"
      x-on:livewire-upload-start="uploading = true"
      x-on:livewire-upload-finish="uploading = false"
      x-on:livewire-upload-error="uploading = false"
      x-on:livewire-upload-progress="progress = $event.detail.progress">

    <input type="file" wire:model="photo" accept="image/*">

    <div x-show="uploading"><progress max="100" x-bind:value="progress"></progress></div>

    @if ($photo && ! $errors->has('photo'))
        <img src="{{ $photo->temporaryUrl() }}" alt="معاينة" width="160">
    @endif
    @error('photo') <p>{{ $message }}</p> @enderror

    <button type="submit" wire:loading.attr="disabled" wire:target="photo,save">حفظ</button>
</form>`,
      notes: [{ lines: '3-6', text: 'أحداث الرفع لعرض شريط التقدم بـ Alpine.' }, { lines: '12-14', text: 'نعرض المعاينة فقط إن كان الملف صالحًا (temporaryUrl يعمل للصور).' }, { lines: '17', text: 'تعطيل الحفظ أثناء الرفع أيضًا.' }]
    }],
    flow: ['اختيار ملف → رفع فوري للمجلد المؤقت مع أحداث التقدم.', 'التحقق الفوري (#[Validate]) → المعاينة.', 'حفظ → authorize → validate → store في public/products → تحديث المنتج.'],
    mistakes: [
      { wrong: 'حفظ المسار المؤقت في قاعدة البيانات.', fix: 'انقل الملف بـ store() واحفظ المسار الناتج.' },
      { wrong: 'استخدام الاسم الأصلي للملف getClientOriginalName() كاسم تخزين.', fix: 'دع store() يولّد اسمًا عشوائيًا؛ الاسم الأصلي قد يحتوي مسارات أو يتصادم.' },
      { wrong: 'نسيان php artisan storage:link.', fix: 'الرابط الرمزي مطلوب لعرض ملفات قرص public.' }
    ],
    security: ['تحقق دائمًا بـ mimes/mimetypes و max؛ لا تعتمد على accept في HTML.', 'لا تخزّن ملفات قابلة للتنفيذ (php, svg بمحتوى script) على قرص عام.', 'للمستندات الخاصة استخدم قرصًا خاصًا وروابط موقعة.'],
    performance: ['الملفات الكبيرة: اضبط حدود upload_max_filesize و post_max_size و temporary_file_upload.rules في config/livewire.php.', 'عالج الصور (تصغير) في Job بالطابور.'],
    exercise: { task: 'ادعم رفع عدة صور بـ <input type="file" wire:model="photos" multiple> وتحقق بـ photos.* .' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'أين يذهب الملف فور اختياره في wire:model؟', options: ['مباشرة إلى المسار النهائي', 'إلى مجلد مؤقت livewire-tmp', 'يبقى في المتصفح حتى الحفظ', 'إلى قاعدة البيانات'], answer: 1, explanation: 'Livewire يرفع الملف فورًا إلى مخزن مؤقت، وأنت تنقله عند الحفظ. هذا ما يسمح بالمعاينة والتحقق المبكر.' },
      { id: 'q2', type: 'tf', question: 'إضافة accept="image/*" كافٍ لضمان أن الملف صورة.', options: ['صح', 'خطأ'], answer: 1, explanation: 'accept مجرد تلميح للمتصفح ويمكن تجاوزه؛ التحقق الحقيقي في الخادم بـ image و mimes.' }
    ]
  },

  'lw-modals-dynamic': {
    what: ['النافذة المنبثقة (Modal) في Livewire غالبًا خاصية boolean تتحكم في ظهورها، والنموذج الديناميكي (Dynamic Form) هو نموذج يضيف ويحذف صفوفًا (مثل بنود الفاتورة) عبر مصفوفة.'],
    why: ['شاشات مثل الفواتير وأوامر الشراء تحتاج عددًا متغيرًا من البنود، والتعديل السريع في نافذة يوفر تنقلات.'],
    problem: ['إدارة صفوف ديناميكية بـ JavaScript يدوي تجعل التحقق والحفظ معقدين.'],
    internals: ['المصفوفة public array $items تُربط عناصرها بـ wire:model="items.0.qty". التحقق بقواعد items.*.qty.', 'Alpine يتحكم في فتح/غلق النافذة محليًا دون طلب، مع ربطها بالخادم عبر $wire.entangle عند الحاجة.'],
    whereFits: 'فواتير، طلبات، نماذج متعددة الخطوات.',
    realWorld: 'فاتورة مبيعات: إضافة بند، حذف بند، حساب الإجمالي، ثم الحفظ في معاملة.',
    code: [{
      path: 'app/Livewire/Invoices/CreateInvoice.php', lang: 'php', responsibility: 'بنود ديناميكية وحساب وحفظ',
      code: `<?php

namespace App\\Livewire\\Invoices;

use App\\Models\\Invoice;
use Illuminate\\Support\\Facades\\DB;
use Livewire\\Component;

class CreateInvoice extends Component
{
    public bool $showModal = false;
    public ?int $customerId = null;
    public array $items = [];

    public function mount(): void
    {
        $this->addItem();
    }

    public function addItem(): void
    {
        $this->items[] = ['description' => '', 'qty' => 1, 'price' => 0];
    }

    public function removeItem(int $index): void
    {
        unset($this->items[$index]);
        $this->items = array_values($this->items);
    }

    public function getTotalProperty(): float
    {
        return collect($this->items)->sum(fn ($i) => (float) $i['qty'] * (float) $i['price']);
    }

    public function save(): void
    {
        $this->authorize('create', Invoice::class);
        $data = $this->validate([
            'customerId'          => ['required', 'exists:customers,id'],
            'items'               => ['required', 'array', 'min:1'],
            'items.*.description' => ['required', 'string', 'max:255'],
            'items.*.qty'         => ['required', 'integer', 'min:1'],
            'items.*.price'       => ['required', 'numeric', 'min:0'],
        ]);

        DB::transaction(function () use ($data) {
            $invoice = Invoice::create(['customer_id' => $data['customerId']]);
            $invoice->items()->createMany($data['items']);
        });

        $this->reset(['items', 'customerId', 'showModal']);
        $this->addItem();
        $this->dispatch('invoice-created');
    }

    public function render()
    {
        return view('livewire.invoices.create-invoice');
    }
}`,
      notes: [
        { lines: '11', text: 'تتحكم في ظهور النافذة.' },
        { lines: '27-28', text: 'array_values يعيد ترقيم المفاتيح بعد الحذف حتى تبقى items.0, items.1 متسلسلة.' },
        { lines: '31-34', text: 'Computed بأسلوب getXProperty (مدعوم في v3) — في القالب $this->total. يمكن أيضًا استخدام #[Computed].' },
        { lines: '39-45', text: 'قواعد بالنجمة تتحقق من كل بند.' },
        { lines: '47-50', text: 'الفاتورة وبنودها في معاملة واحدة: إما كلها أو لا شيء.' }
      ]
    }, {
      path: 'resources/views/livewire/invoices/create-invoice.blade.php', lang: 'blade', responsibility: 'النافذة والصفوف',
      code: `<div>
    <button type="button" wire:click="$set('showModal', true)">فاتورة جديدة</button>

    @if ($showModal)
        <div class="modal" x-data x-on:keydown.escape.window="$wire.set('showModal', false)">
            <form wire:submit="save">
                @foreach ($items as $index => $item)
                    <div wire:key="item-{{ $index }}">
                        <input wire:model="items.{{ $index }}.description" placeholder="الوصف">
                        <input type="number" wire:model.live.debounce.300ms="items.{{ $index }}.qty">
                        <input type="number" step="0.01" wire:model.live.debounce.300ms="items.{{ $index }}.price">
                        <button type="button" wire:click="removeItem({{ $index }})">×</button>
                        @error("items.$index.qty") <span>{{ $message }}</span> @enderror
                    </div>
                @endforeach
                <button type="button" wire:click="addItem">+ بند</button>
                <p>الإجمالي: {{ number_format($this->total, 2) }}</p>
                <button type="submit">حفظ</button>
                <button type="button" wire:click="$set('showModal', false)">إلغاء</button>
            </form>
        </div>
    @endif
</div>`,
      notes: [{ lines: '2', text: '$set سحرية لتعيين خاصية مباشرة من القالب.' }, { lines: '5', text: 'Escape يغلق النافذة عبر $wire من Alpine.' }, { lines: '10-11', text: 'live مع debounce ليتحدث الإجمالي أثناء الكتابة.' }]
    }],
    flow: ['فتح النافذة → showModal = true → render.', 'إضافة/حذف بنود يعدّل المصفوفة ويعيد الرسم.', 'حفظ → تحقق كل البنود → معاملة → إعادة ضبط → حدث invoice-created.'],
    mistakes: [
      { wrong: 'unset دون array_values.', fix: 'أعد ترقيم المصفوفة لتجنب فجوات في الفهارس وأخطاء wire:model.' },
      { wrong: 'حساب السعر من القيمة القادمة من المتصفح كسعر نهائي في نظام بيع.', fix: 'في البيع الحقيقي اجلب السعر من المنتج في الخادم.' }
    ],
    security: ['لا تثق بالأسعار القادمة من الواجهة في عمليات البيع؛ أعد حسابها من قاعدة البيانات.', 'تحقق من exists للمفاتيح الأجنبية.'],
    performance: ['live على الكمية/السعر مع debounce مقبول؛ أو احسب الإجمالي في Alpine بدون طلبات.'],
    exercise: { task: 'اجعل كل بند يختار product_id من قائمة، واملأ السعر تلقائيًا من قاعدة البيانات في updatedItems().' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'لماذا نستخدم array_values بعد unset في مصفوفة البنود؟', options: ['للأداء', 'لإعادة ترقيم الفهارس حتى تبقى items.0, items.1... متسلسلة', 'لحذف القيم الفارغة', 'لا فائدة'], answer: 1, explanation: 'المفاتيح غير المتسلسلة تُسلسل في JSON ككائن بدل مصفوفة وتسبب ربطًا خاطئًا في wire:model.' },
      { id: 'q2', type: 'mcq', question: 'ما فائدة DB::transaction عند حفظ الفاتورة وبنودها؟', options: ['تسريع الحفظ', 'ضمان حفظ الفاتورة وكل بنودها معًا أو لا شيء', 'التحقق من المدخلات', 'إرسال بريد'], answer: 1, explanation: 'لو فشل إدراج بند بعد إنشاء الفاتورة، تُلغى العملية كلها فلا تبقى فاتورة ناقصة.' }
    ]
  },

  'lw-nested': {
    what: ['المكونات المتداخلة: مكوّن أب يعرض مكونات أبناء ويمرر لها بيانات كمعاملات. في v3 الخصائص الممررة للابن غير تفاعلية افتراضيًا: إن تغيرت في الأب لا يتحدث الابن، إلا إذا وُسمت بـ #[Reactive].', '#[Modelable] يسمح بربط خاصية في الابن بـ wire:model من الأب، لصنع حقول إدخال مخصصة قابلة لإعادة الاستخدام.'],
    why: ['تقسيم الشاشات المعقدة (لوحة تحكم) إلى مكونات مستقلة يسهّل الصيانة ويجعل كل جزء يتحدث مستقلًا.'],
    problem: ['مكوّن واحد بألف سطر، أو أبناء لا يتحدثون عند تغير الأب.'],
    internals: ['كل ابن مكوّن مستقل بلقطة وطلبات خاصة. عند إعادة رسم الأب، لا يُعاد رسم الأبناء (Islands) إلا إذا تغيرت خاصية #[Reactive] أو تغيّر wire:key.', 'wire:key ضروري للأبناء داخل الحلقات حتى يتتبعهم Livewire.'],
    whereFits: 'لوحات التحكم، صفحات التفاصيل مع أقسام، قوائم بعناصر قابلة للتعديل.',
    realWorld: 'لوحة: مكوّن أب لاختيار الفترة (شهر/سنة) وأبناء (مبيعات، طلبات، عملاء) تتحدث عند تغيير الفترة.',
    code: [{
      path: 'app/Livewire/Dashboard/SalesCard.php', lang: 'php', responsibility: 'ابن يتفاعل مع تغيير الفترة',
      code: `<?php

namespace App\\Livewire\\Dashboard;

use App\\Models\\Order;
use Livewire\\Attributes\\Computed;
use Livewire\\Attributes\\Reactive;
use Livewire\\Component;

class SalesCard extends Component
{
    #[Reactive]
    public string $period;

    #[Computed]
    public function total(): float
    {
        $from = $this->period === 'year' ? now()->startOfYear() : now()->startOfMonth();
        return (float) Order::where('created_at', '>=', $from)->sum('total');
    }

    public function render()
    {
        return view('livewire.dashboard.sales-card');
    }
}`,
      notes: [{ lines: '12-13', text: '#[Reactive]: عندما يغيّر الأب period، يُعاد رسم هذا الابن تلقائيًا. لا يمكن للابن تعديل خاصية Reactive.' }]
    }, {
      path: 'resources/views/livewire/dashboard/index.blade.php', lang: 'blade', responsibility: 'الأب يمرر الفترة',
      code: `<div>
    <select wire:model.live="period">
        <option value="month">هذا الشهر</option>
        <option value="year">هذه السنة</option>
    </select>

    <livewire:dashboard.sales-card :period="$period" />
    <livewire:dashboard.orders-card :period="$period" />
</div>`,
      notes: [{ lines: '7', text: 'تمرير خاصية الأب للابن بصيغة :prop="$value".' }]
    }],
    flow: ['تغيير الفترة في الأب → طلب للأب → render الأب.', 'Livewire يلاحظ تغير خاصية Reactive للأبناء → يعيد رسمهم في نفس الطلب.'],
    mistakes: [
      { wrong: 'توقع أن يتحدث الابن تلقائيًا بدون #[Reactive].', fix: 'أضف #[Reactive] أو أرسل حدثًا.' },
      { wrong: 'تعديل خاصية Reactive داخل الابن.', fix: 'الابن يقرأ فقط؛ لتعديل قيمة في الأب استخدم حدثًا أو #[Modelable].' }
    ],
    security: ['الخصائص الممررة للابن تبقى قابلة للتعديل من المتصفح في طلبات الابن (ما عدا Reactive التي يحميها Livewire)؛ تحقق من الصلاحيات في الابن نفسه.'],
    performance: ['#[Reactive] تعني إعادة رسم الأبناء مع كل تغيير؛ استخدمها فقط حيث يلزم.', 'الأبناء المكلفون يمكن تحميلهم بـ lazy.'],
    exercise: { task: 'أنشئ مكوّن SearchInput بـ #[Modelable] واستخدمه في الأب بـ <livewire:search-input wire:model.live="search" />.' },
    quiz: [
      { id: 'q1', type: 'tf', question: 'في Livewire 3، الخاصية الممررة للابن تتحدث تلقائيًا عند تغيرها في الأب.', options: ['صح', 'خطأ'], answer: 1, explanation: 'ليست تفاعلية افتراضيًا (لأسباب أداء)؛ تحتاج #[Reactive].' },
      { id: 'q2', type: 'mcq', question: 'ما فائدة #[Modelable]؟', options: ['حماية الخاصية', 'السماح للأب بربط خاصية الابن بـ wire:model', 'تخزين مؤقت', 'رفع ملفات'], answer: 1, explanation: 'يحوّل الابن إلى "حقل إدخال" مخصص يمكن ربطه من الأب.' }
    ]
  },

  'lw-navigate-poll': {
    what: ['wire:navigate يحول الروابط العادية إلى تنقل SPA: يجلب الصفحة الجديدة بالخلفية ويستبدل المحتوى دون إعادة تحميل كاملة. wire:poll يعيد تحديث المكوّن دوريًا. wire:transition يحرّك ظهور/اختفاء العناصر. wire:dirty يكشف التعديلات غير المحفوظة.'],
    why: ['تجربة أسرع تشبه التطبيقات الحديثة مع أقل جهد، وتحديث بيانات لحظية بسيطة (حالة طلب) بدون WebSockets.'],
    problem: ['إعادة تحميل الصفحة كاملة بما فيها الشريط الجانبي والـ scripts مع كل نقرة.'],
    internals: ['wire:navigate يجلب HTML الصفحة التالية (مع prefetch عند المرور بالماوس عبر .hover)، ويستبدل <body> ويحدّث <head>، ويحافظ على العناصر داخل @persist (مثل مشغل صوت).', 'wire:poll يرسل طلب render كل 2.5s افتراضيًا (أو wire:poll.10s)، ويُبطئ Livewire الاستطلاع كثيرًا عندما يكون التبويب في الخلفية لتوفير الموارد (استخدم .keep-alive لإبقائه بنفس المعدل، و .visible لتشغيله فقط حين يكون العنصر ظاهرًا).'],
    whereFits: 'روابط القائمة الجانبية، صفحات حالة المهام، لوحات بسيطة.',
    realWorld: 'شريط جانبي بروابط wire:navigate، وصفحة "حالة التصدير" تتحدث كل 5 ثوانٍ حتى انتهاء العملية.',
    code: [{
      path: 'resources/views/components/layouts/app.blade.php', lang: 'blade', responsibility: 'تخطيط بتنقل SPA',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <title>{{ $title ?? 'لوحة التحكم' }}</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    @persist('sidebar')
        <nav>
            <a href="{{ route('dashboard') }}" wire:navigate>الرئيسية</a>
            <a href="{{ route('orders.index') }}" wire:navigate.hover>الطلبات</a>
        </nav>
    @endpersist

    <main>{{ $slot }}</main>
</body>
</html>`,
      notes: [{ lines: '8-13', text: '@persist يُبقي العنصر كما هو بين الصفحات (لا يُعاد إنشاؤه).' }, { lines: '11', text: '.hover يبدأ جلب الصفحة عند تمرير الماوس فيصبح الانتقال شبه فوري.' }]
    }, {
      path: 'resources/views/livewire/export-status.blade.php', lang: 'blade', responsibility: 'استطلاع دوري وانتقالات',
      code: `<div @if (! $export->finished) wire:poll.5s @endif>
    <p>الحالة: {{ $export->status }} ({{ $export->progress }}%)</p>

    @if ($export->finished)
        <a href="{{ $export->downloadUrl() }}" wire:transition>تحميل الملف</a>
    @endif
</div>`,
      notes: [{ lines: '1', text: 'الاستطلاع يعمل فقط حتى تنتهي العملية — يتوقف تلقائيًا بعدها.' }, { lines: '5', text: 'wire:transition يحرّك ظهور الرابط.' }]
    }],
    flow: ['نقر رابط wire:navigate → جلب الصفحة → استبدال المحتوى → تحديث الرابط في الشريط.', 'كل 5 ثوانٍ: طلب render → تحديث النسبة → عند الانتهاء يختفي wire:poll من HTML فيتوقف.'],
    mistakes: [
      { wrong: 'scripts في الصفحة تعمل مرة واحدة فقط مع wire:navigate.', fix: 'استمع لحدث livewire:navigated لإعادة التهيئة.' },
      { wrong: 'wire:poll كل ثانية على صفحة يزورها الآلاف.', fix: 'استخدم فترات أطول أو Broadcasting (Laravel Reverb) للتحديث اللحظي.' }
    ],
    security: ['wire:poll يعيد تنفيذ render والصلاحيات تُفحص في كل مرة — تأكد أنها موجودة في render أو mount.'],
    performance: ['wire:poll = طلب دوري لكل مستخدم مفتوح؛ احسب الحمل: 1000 مستخدم × كل 5s = 200 طلب/ثانية.'],
    exercise: { task: 'أضف wire:navigate لكل روابط القائمة، وتأكد من بقاء حالة "القائمة مطوية" عبر @persist.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'ما فائدة @persist مع wire:navigate؟', options: ['تخزين في قاعدة البيانات', 'الإبقاء على عنصر (مثل مشغل) دون إعادة إنشائه عند الانتقال', 'تسريع الاستعلامات', 'حماية CSRF'], answer: 1, explanation: 'العناصر داخل @persist تُنقل كما هي إلى الصفحة الجديدة فتحافظ على حالتها.' }
    ],
    versionNotes: [{ version: 'Livewire 4', text: 'wire:transition يستخدم View Transitions API وأُزيلت المعدِّلات مثل .opacity و .scale و .duration. ومع @persist أصبح wire:scroll هو wire:navigate:scroll.' }]
  },

  'lw-lazy-performance': {
    what: ['التحميل الكسول (Lazy Loading) يؤجل رسم المكوّن حتى بعد تحميل الصفحة: يظهر Placeholder أولًا ثم يُجلب المحتوى بطلب منفصل. وتحسين الأداء يشمل تقليل حجم الحالة، والاستعلامات، وعدد الطلبات.'],
    why: ['مكوّن رسم بياني يستغرق 2 ثانية يجعل الصفحة كلها تنتظر. مع lazy تظهر الصفحة فورًا ويُحمّل الثقيل لاحقًا.'],
    problem: ['لوحات تحكم بطيئة لأن كل الويدجتات تُحسب قبل إرسال أي HTML.'],
    internals: ['#[Lazy] أو <livewire:revenue lazy /> يجعل الرسم الأولي يعيد placeholder فقط، ثم يرسل المتصفح طلبًا لتحميل المكوّن عند ظهوره في الشاشة (Viewport).', 'placeholder() تعيد HTML بسيطًا (يجب أن يحتوي نفس نوع العنصر الجذر).'],
    whereFits: 'الويدجتات الثقيلة، الأقسام أسفل الصفحة، الجداول الكبيرة.',
    realWorld: 'لوحة مدير: بطاقات الإحصاء الثقيلة lazy، والقائمة الرئيسية تظهر فورًا.',
    code: [{
      path: 'app/Livewire/Dashboard/RevenueChart.php', lang: 'php', responsibility: 'مكوّن ثقيل يُحمّل لاحقًا',
      code: `<?php

namespace App\\Livewire\\Dashboard;

use App\\Models\\Order;
use Livewire\\Attributes\\Lazy;
use Livewire\\Component;

#[Lazy]
class RevenueChart extends Component
{
    public function placeholder()
    {
        return <<<'HTML'
        <div class="animate-pulse h-64 bg-gray-200">جاري تحميل الإيرادات...</div>
        HTML;
    }

    public function render()
    {
        $monthly = Order::query()
            ->selectRaw('YEAR(created_at) as y, MONTH(created_at) as m, SUM(total) as revenue')
            ->where('created_at', '>=', now()->subYear())
            ->groupBy('y', 'm')
            ->orderBy('y')->orderBy('m')
            ->get();

        return view('livewire.dashboard.revenue-chart', compact('monthly'));
    }
}`,
      notes: [{ lines: '9', text: 'كل استخدامات المكوّن ستكون كسولة.' }, { lines: '12-17', text: 'HTML يظهر فورًا مكان المكوّن.' }, { lines: '22', text: 'تجميع في قاعدة البيانات بدل جلب كل الطلبات إلى PHP. (YEAR/MONTH دوال MySQL؛ في PostgreSQL استخدم EXTRACT).' }]
    }, {
      path: 'checklist', lang: 'text', responsibility: 'قائمة تحسين أداء Livewire',
      code: `1. Keep public properties small: store IDs, not collections.
2. Use #[Computed] for derived data (not serialized into the snapshot).
3. Prefer deferred wire:model; use .live only with debounce.
4. Eager load relations (with) and select only needed columns.
5. Always add wire:key inside loops.
6. Lazy-load heavy components (#[Lazy] / lazy attribute).
7. Use wire:loading.delay to avoid flicker.
8. Move slow work (emails, PDFs, imports) to queued jobs.
9. Index the columns you filter and sort by.
10. Measure with Laravel Debugbar / Telescope before optimizing.`
    }],
    flow: ['الصفحة تُرسل مع placeholder → تظهر فورًا.', 'عند ظهور المكوّن في الشاشة: طلب منفصل يرسم RevenueChart.', 'يُستبدل placeholder بالمحتوى.'],
    mistakes: [
      { wrong: 'جعل كل المكونات lazy.', fix: 'المكونات الخفيفة الظاهرة أعلى الصفحة لا تحتاجه؛ يضيف طلبات بلا فائدة.' },
      { wrong: 'placeholder بعنصر جذر مختلف عن القالب الحقيقي.', fix: 'استخدم نفس نوع العنصر لتجنب أخطاء الدمج.' }
    ],
    security: ['المكوّن الكسول يُطلب بطلب منفصل؛ الصلاحيات يجب أن تُفحص في mount/render وليس الاعتماد على الصفحة الأب.'],
    performance: ['يحسّن Time-to-first-paint بشكل ملحوظ للوحات.', 'اجمع البيانات في SQL (SUM/GROUP BY) بدلًا من PHP.'],
    exercise: { task: 'اجعل بطاقة "أكثر المنتجات مبيعًا" lazy مع placeholder هيكلي (skeleton).' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'متى يُرسل طلب تحميل المكوّن الكسول؟', options: ['قبل تحميل الصفحة', 'عند ظهوره في الشاشة بعد تحميل الصفحة', 'عند الضغط عليه فقط', 'كل 5 ثوانٍ'], answer: 1, explanation: 'Livewire يستخدم Intersection Observer لتحميله عند ظهوره.' }
    ],
    versionNotes: [{ version: 'Livewire 4', text: 'مفتاح lazy_placeholder في الإعدادات أصبح component_placeholder، وأُضيفت خيارات جديدة مثل lazy.bundle و #[Defer] لتجميع الطلبات.' }]
  },

  'lw-alpine': {
    what: ['Alpine.js مضمّن في Livewire 3. يُستخدم للتفاعلات التي لا تحتاج الخادم (فتح قائمة، تبويبات، عدّاد أحرف)، و $wire هو جسر Alpine إلى المكوّن: قراءة وتعديل الخصائص واستدعاء الأفعال.'],
    why: ['ليس كل تفاعل يستحق طلب HTTP. فتح/غلق قائمة منسدلة عبر الخادم بطيء وهدر.'],
    problem: ['خلط الحالة: قيمة في Alpine وأخرى في Livewire غير متزامنتين.'],
    internals: ['$wire.title يقرأ الخاصية، $wire.title = "x" يعدّلها محليًا (تُرسل مع الطلب التالي)، $wire.save() يستدعي الفعل ويعيد Promise.', '$wire.entangle(\'open\') يربط متغير Alpine بخاصية Livewire في الاتجاهين. افتراضيًا مؤجَّل، و .live لمزامنة فورية. في الغالب يكفي استخدام $wire.open مباشرة بدل entangle.'],
    whereFits: 'داخل قوالب مكونات Livewire.',
    realWorld: 'عداد أحرف لوصف المنتج (Alpine فقط) + زر "حفظ مسودة" يستدعي $wire.saveDraft().',
    code: [{
      path: 'resources/views/livewire/products/description-editor.blade.php', lang: 'blade', responsibility: 'Alpine + $wire',
      code: `<div x-data="{ max: 500, open: false }">
    <textarea wire:model="description" x-ref="box" maxlength="500"></textarea>

    {{-- pure Alpine: no request --}}
    <small x-text="($wire.description?.length ?? 0) + ' / ' + max"></small>

    {{-- call a Livewire action from Alpine --}}
    <button type="button" x-on:click="$wire.saveDraft().then(() => open = true)">حفظ مسودة</button>

    <div x-show="open" x-transition x-on:click.outside="open = false">تم حفظ المسودة</div>
</div>`,
      notes: [
        { lines: '1', text: 'حالة محلية في Alpine.' },
        { lines: '5', text: '$wire.description يقرأ قيمة الخاصية الحالية في المتصفح دون طلب.' },
        { lines: '8', text: 'استدعاء فعل Livewire يعيد Promise.' }
      ]
    }],
    flow: ['الكتابة → تحديث $wire.description محليًا → Alpine يحدّث العداد فورًا.', 'حفظ مسودة → طلب لـ saveDraft() → عند الانتهاء يظهر التنبيه.'],
    mistakes: [
      { wrong: 'استخدام @entangle من v2 بشكل مفرط.', fix: 'في v3 استخدم $wire.prop مباشرة أو $wire.entangle عند الحاجة فقط.' },
      { wrong: 'تحميل Alpine مرة ثانية من CDN.', fix: 'Livewire 3 يضمّن Alpine؛ التحميل المكرر يسبب أخطاء.' }
    ],
    security: ['أي قيمة تعيّنها عبر $wire تصل للخادم كمدخل مستخدم عادي.'],
    performance: ['انقل التفاعلات البحتة (UI-only) إلى Alpine لتوفير الطلبات.'],
    exercise: { task: 'أنشئ تبويبات (Tabs) بـ Alpine فقط داخل مكوّن Livewire، وتذكر التبويب النشط في خاصية Livewire عبر $wire.entangle.' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'كيف تستدعي الفعل save من Alpine؟', options: ['Livewire.save()', '$wire.save()', 'this.save()', 'wire:save'], answer: 1, explanation: '$wire هو كائن الوصول للمكوّن الحالي من Alpine ويعيد Promise.' },
      { id: 'q2', type: 'tf', question: 'يجب تثبيت Alpine منفصلًا مع Livewire 3.', options: ['صح', 'خطأ'], answer: 1, explanation: 'Livewire 3 يتضمن Alpine تلقائيًا؛ تحميله مجددًا يسبب تعارضًا.' }
    ]
  },

  'lw-security': {
    what: ['أمان Livewire يعني فهم أن كل مكوّن يكشف "نقاط وصول" للمتصفح: الخصائص العامة قابلة للتعديل، والأفعال العامة قابلة للاستدعاء بأي معاملات. الحماية تعتمد على: التفويض داخل الأفعال، #[Locked] للخصائص الحساسة، والتحقق من المدخلات.'],
    why: ['أخطاء الأمان في Livewire شائعة لأن الواجهة تبدو "داخلية" بينما هي طلبات HTTP عادية يمكن تزويرها بأدوات المطور.'],
    problem: ['مكوّن يحتوي public int $userId يستخدمه لتعديل بيانات؛ يغيّره المهاجم إلى معرّف مستخدم آخر.'],
    internals: ['#[Locked] يمنع تعديل الخاصية من المتصفح (يرمي استثناء). خصائص Models محمية تلقائيًا من تغيير المعرّف.', 'اللقطة موقّعة بـ checksum؛ لكن التحديثات (updates) والأفعال (calls) مدخلات حرة.', 'Middleware: الطلبات اللاحقة تمر عبر مسار /livewire/update؛ Livewire يعيد تطبيق Middleware المسار الأصلي (persistent middleware) مثل auth.'],
    whereFits: 'كل مكوّن يعدّل بيانات أو يعرض بيانات مقيدة.',
    realWorld: 'مكوّن تعديل طلب في نظام متعدد المستأجرين (Multi-tenant): يجب منع الوصول لطلبات شركة أخرى.',
    code: [{
      path: 'app/Livewire/Orders/EditOrder.php', lang: 'php', responsibility: 'نمط آمن',
      code: `<?php

namespace App\\Livewire\\Orders;

use App\\Models\\Order;
use Livewire\\Attributes\\Locked;
use Livewire\\Component;

class EditOrder extends Component
{
    #[Locked]
    public int $orderId;

    public string $notes = '';

    public function mount(Order $order): void
    {
        $this->authorize('update', $order);
        $this->orderId = $order->id;
        $this->notes = (string) $order->notes;
    }

    public function save(): void
    {
        $order = Order::findOrFail($this->orderId);
        $this->authorize('update', $order);

        $this->validate(['notes' => ['nullable', 'string', 'max:2000']]);
        $order->update(['notes' => $this->notes]);
    }

    protected function recalculateTotals(Order $order): void
    {
        // internal helper — protected, so not callable from the browser
    }

    public function render()
    {
        return view('livewire.orders.edit-order');
    }
}`,
      notes: [
        { lines: '11-12', text: 'Locked: أي محاولة لتغيير orderId من المتصفح ترمي استثناء.' },
        { lines: '25-26', text: 'نعيد الجلب والتفويض داخل الفعل — دفاع متعدد الطبقات.' },
        { lines: '28', text: 'تحقق من المدخلات قبل الحفظ.' },
        { lines: '32-35', text: 'الدوال المساعدة protected/private لا يمكن استدعاؤها كأفعال.' }
      ]
    }],
    flow: ['mount: تفويض أولي وحفظ المعرّف مقفلًا.', 'save: إعادة جلب → تفويض → تحقق → حفظ.'],
    mistakes: [
      { wrong: 'public $isAdmin = false; يُستخدم لإظهار أزرار ومنح صلاحيات.', fix: 'احسب الصلاحيات من المستخدم المصادق في كل طلب (Gate/Policy)، لا من خاصية.' },
      { wrong: 'الاعتماد على إخفاء الزر في Blade كحماية.', fix: 'الإخفاء تجربة مستخدم؛ الحماية في الفعل بـ authorize.' },
      { wrong: 'وضع API keys في خصائص عامة.', fix: 'اقرأها من config داخل الفعل.' }
    ],
    security: ['قاعدة ذهبية: عامل كل فعل كأنه Route عام، وكل خاصية عامة كأنها حقل نموذج يمكن تزويره.', 'استخدم Policies لكل Model، و #[Locked] لأي معرّف يُخزّن كرقم.', 'لا تمرر بيانات حساسة للقالب إلا إذا كان المستخدم مخولًا لرؤيتها.'],
    performance: ['إعادة جلب الـ Model في كل فعل استعلام إضافي صغير مقابل أمان كبير — يستحق.'],
    exercise: { task: 'راجع مكوّنًا لديك: ضع #[Locked] على كل معرّف رقمي، وأضف authorize لكل فعل يعدّل بيانات.', challenge: 'lw-authorize-action' },
    quiz: [
      { id: 'q1', type: 'scenario', question: 'مكوّن به public int $accountId يستخدمه لتحويل أموال. ما الإصلاح الأهم؟', options: ['جعله string', '#[Locked] + التفويض داخل الفعل', 'إخفاؤه في HTML', 'تشفيره في JavaScript'], answer: 1, explanation: 'Locked يمنع التعديل، والتفويض يضمن أن المستخدم يملك الحساب حتى لو تغيرت الظروف.' },
      { id: 'q2', type: 'tf', question: 'إخفاء زر الحذف بـ @can كافٍ لمنع الحذف.', options: ['صح', 'خطأ'], answer: 1, explanation: 'يمكن استدعاء الفعل مباشرة عبر طلب مصطنع. يجب authorize داخل الفعل.' }
    ]
  },

  'lw-testing': {
    what: ['Livewire يوفر Livewire::test() لاختبار المكونات بدون متصفح: تعيين خصائص، استدعاء أفعال، والتحقق من الأخطاء والأحداث والمحتوى وإعادة التوجيه.'],
    why: ['المكونات تحتوي منطق عمل وتفويض؛ اختبارها يمنع الانحدار (Regression) ويثبت أن الحماية تعمل.'],
    problem: ['اختبار يدوي متكرر لكل نموذج بعد كل تعديل.'],
    internals: ['Livewire::test(Component::class, [params]) يحاكي mount ويعيد كائن Testable. ->set() ثم ->call() يمرّان بنفس دورة الحياة الحقيقية (hydrate, validate...).'],
    whereFits: 'tests/Feature/Livewire/.',
    realWorld: 'اختبار أن إنشاء عميل يتطلب بريدًا صحيحًا، وأن الموظف لا يستطيع حذف عميل.',
    code: [{
      path: 'tests/Feature/Livewire/CreateCustomerTest.php', lang: 'php', responsibility: 'اختبارات Pest لمكوّن',
      code: `<?php

use App\\Livewire\\Customers\\CreateCustomer;
use App\\Models\\Customer;
use App\\Models\\User;
use Livewire\\Livewire;

it('validates the email', function () {
    $this->actingAs(User::factory()->admin()->create());

    Livewire::test(CreateCustomer::class)
        ->set('form.name', 'Acme Co')
        ->set('form.email', 'not-an-email')
        ->call('save')
        ->assertHasErrors(['form.email' => 'email']);
});

it('creates a customer and redirects', function () {
    $this->actingAs(User::factory()->admin()->create());

    Livewire::test(CreateCustomer::class)
        ->set('form.name', 'Acme Co')
        ->set('form.email', 'sales@acme.test')
        ->call('save')
        ->assertHasNoErrors()
        ->assertRedirect();

    expect(Customer::where('email', 'sales@acme.test')->exists())->toBeTrue();
});

it('forbids users without permission', function () {
    $this->actingAs(User::factory()->create());

    Livewire::test(CreateCustomer::class)
        ->set('form.name', 'Acme Co')
        ->set('form.email', 'sales@acme.test')
        ->call('save')
        ->assertForbidden();
});`,
      notes: [
        { lines: '9', text: 'admin() هنا حالة (state) مخصصة في UserFactory — تعرّفها أنت.' },
        { lines: '15', text: 'assertHasErrors مع اسم القاعدة يتحقق أن قاعدة email تحديدًا فشلت.' },
        { lines: '38', text: 'assertForbidden يتحقق أن authorize رفض الطلب (403).' }
      ]
    }],
    flow: ['actingAs يسجل دخول مستخدم.', 'Livewire::test → mount.', 'set/call يمرّان عبر hydrate → updated → action → render.', 'التأكيدات على النتيجة.'],
    expected: 'تشغيل php artisan test --filter=CreateCustomer يعرض 3 اختبارات ناجحة.',
    mistakes: [
      { wrong: 'اختبار المسار السعيد فقط.', fix: 'اختبر الأخطاء والتفويض أيضًا — هي الأهم.' },
      { wrong: 'عدم استخدام RefreshDatabase.', fix: 'فعّله في tests/Pest.php لاختبارات Feature.' }
    ],
    security: ['اختبارات التفويض توثّق قواعد الأمان وتمنع كسرها مستقبلًا.'],
    performance: ['استخدم قاعدة SQLite في الذاكرة للاختبارات السريعة إن كانت متوافقة مع استعلاماتك.'],
    exercise: { task: 'اكتب اختبارًا يتحقق أن ProductIndex يعيد للصفحة 1 عند تغيير البحث (assertSet(\'paginators.page\', 1)).' },
    quiz: [
      { id: 'q1', type: 'mcq', question: 'كيف تتحقق أن المكوّن أرسل الحدث task-created؟', options: ['->assertEmitted()', '->assertDispatched(\'task-created\')', '->assertEvent()', '->seeEvent()'], answer: 1, explanation: 'في v3 أصبح assertDispatched بدل assertEmitted من v2.' }
    ],
    versionNotes: [{ version: 'Livewire 4', text: 'من يستخدم Volt: Volt::test(\'counter\') يصبح Livewire::test(\'counter\') بعد الانتقال لمكونات الملف الواحد.' }]
  }
}
