import { lessons } from '@/data/lessons'

export interface GlossaryTerm { en: string; ar: string; def?: string; lessonId?: string; lessonTitle?: string }

const extra: GlossaryTerm[] = [
  { en: 'Artisan', ar: 'أداة سطر الأوامر', def: 'واجهة أوامر Laravel: php artisan make:model, migrate, queue:work...' },
  { en: 'Eloquent', ar: 'الـ ORM الخاص بـ Laravel', def: 'Active Record: كل Model يمثل جدولًا وكل كائن صفًا.' },
  { en: 'Mass Assignment', ar: 'الإسناد الجماعي', def: 'تمرير مصفوفة لـ create/update؛ يُقيد بـ $fillable.' },
  { en: 'N+1 Problem', ar: 'مشكلة N+1', def: 'استعلام لكل عنصر في الحلقة بدل استعلام مجمّع؛ تُحل بـ with().' },
  { en: 'Route Model Binding', ar: 'ربط النموذج بالمسار', def: 'تحويل معامل المسار إلى Model تلقائيًا أو 404.' },
  { en: 'Form Request', ar: 'طلب النموذج', def: 'كلاس يجمع تحقق وتفويض طلب معين.' },
  { en: 'Policy', ar: 'سياسة التفويض', def: 'كلاس قواعد صلاحيات لـ Model واحد.' },
  { en: 'Gate', ar: 'بوابة', def: 'قاعدة تفويض عامة بإغلاق (Closure).' },
  { en: 'Job', ar: 'مهمة', def: 'وحدة عمل تُنفذ في الطابور.' },
  { en: 'Worker', ar: 'عامل', def: 'عملية php artisan queue:work تسحب المهام وتنفذها.' },
  { en: 'Idempotency', ar: 'عدم التأثر بالتكرار', def: 'تنفيذ العملية مرة أو عدة مرات يعطي نفس النتيجة.' },
  { en: 'Snapshot', ar: 'لقطة حالة Livewire', def: 'حالة المكوّن الموقعة المرسلة مع كل طلب.' },
  { en: 'wire:key', ar: 'مفتاح العنصر', def: 'معرّف فريد للعناصر داخل الحلقات لدمج DOM الصحيح.' },
  { en: 'Facade', ar: 'واجهة ساكنة', def: 'وصول ساكن لخدمة في الحاوية: Cache::get().' },
  { en: 'Service Provider', ar: 'مزود الخدمة', def: 'مكان تسجيل الخدمات (register) والتهيئة (boot).' },
  { en: 'DTO', ar: 'كائن نقل البيانات', def: 'كائن بسيط مكتوب الأنواع ينقل البيانات بين الطبقات.' },
  { en: 'Webhook', ar: 'استدعاء عكسي', def: 'طلب HTTP من خدمة خارجية لإبلاغك بحدث؛ يجب التحقق من توقيعه.' },
  { en: 'Pivot Table', ar: 'جدول وسيط', def: 'جدول يربط Many-to-Many.' },
]

const fromLessons: GlossaryTerm[] = lessons.filter(l => l.content?.terms)
  .flatMap(l => l.content!.terms!.map(t => ({ ...t, lessonId: l.id, lessonTitle: l.titleAr })))

const seen = new Set<string>()
export const glossary: GlossaryTerm[] = [...extra, ...fromLessons]
  .filter(t => { const k = t.en.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true })
  .sort((a, b) => a.en.localeCompare(b.en))
