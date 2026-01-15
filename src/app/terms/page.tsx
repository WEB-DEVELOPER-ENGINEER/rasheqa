import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'شروط الاستخدام | رشيقة',
  description: 'شروط وأحكام استخدام منصة رشيقة',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <div className="pt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">شروط الاستخدام</h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-8">
            <p className="text-gray-600">آخر تحديث: {new Date().toLocaleDateString('ar-EG')}</p>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">قبول الشروط</h2>
              <p>
                باستخدامك لموقع رشيقة وشرائك لمنتجاتنا، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام خدماتنا.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">المنتجات والمحتوى</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>جميع المنتجات المعروضة هي محتوى رقمي (ملفات PDF) للقراءة فقط</li>
                <li>المحتوى محمي بموجب قوانين حقوق الملكية الفكرية</li>
                <li>يُسمح بالوصول للمحتوى من جهاز واحد فقط</li>
                <li>لا يُسمح بتحميل أو طباعة أو نسخ أو مشاركة المحتوى</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">الترخيص والاستخدام</h2>
              <p>
                عند شرائك لأي منتج، نمنحك ترخيصاً شخصياً غير قابل للتحويل للوصول إلى المحتوى ومشاهدته من جهاز واحد فقط. هذا الترخيص:
              </p>
              <ul className="list-disc pr-6 space-y-2">
                <li>للاستخدام الشخصي فقط</li>
                <li>لا يمكن نقله أو بيعه لأي شخص آخر</li>
                <li>مرتبط بالجهاز الذي تفتح منه الرابط لأول مرة</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">حماية المحتوى</h2>
              <p>
                للحفاظ على قيمة المحتوى وحماية حقوق المؤلفين، نستخدم تقنيات حماية متعددة تشمل:
              </p>
              <ul className="list-disc pr-6 space-y-2">
                <li>ربط الوصول بجهاز واحد عبر بصمة الجهاز</li>
                <li>إضافة علامات مائية تحتوي على بياناتك</li>
                <li>منع التحميل والطباعة والنسخ</li>
                <li>مراقبة محاولات الوصول غير المصرح بها</li>
              </ul>
              <p className="mt-4 text-red-600 font-medium">
                ⚠️ أي محاولة لتجاوز هذه الحماية أو مشاركة المحتوى ستؤدي إلى إلغاء الوصول فوراً بدون استرجاع المبلغ.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">الدفع والأسعار</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>جميع الأسعار بالجنيه المصري (EGP)</li>
                <li>نقبل الدفع عبر بطاقات الائتمان (Visa/Mastercard) وInstaPay</li>
                <li>الدفع بالبطاقة: يتم تسليم المنتج فوراً وتلقائياً على البريد الإلكتروني</li>
                <li>الدفع عبر InstaPay: يتم تسليم المنتج عبر واتساب بعد تأكيد الدفع</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">سياسة الاسترجاع</h2>
              <p>
                نقدم ضمان استرجاع المال لمدة 14 يوماً من تاريخ الشراء. للمزيد من التفاصيل، يرجى مراجعة صفحة سياسة الاسترجاع.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">إخلاء المسؤولية الطبية</h2>
              <p>
                المعلومات الواردة في منتجاتنا هي لأغراض معلوماتية فقط ولا تعتبر:
              </p>
              <ul className="list-disc pr-6 space-y-2">
                <li>نصيحة طبية أو بديلاً عن استشارة طبيب مختص</li>
                <li>علاجاً لأي حالة صحية</li>
                <li>ضماناً لنتائج معينة</li>
              </ul>
              <p className="mt-4">
                يجب استشارة طبيبك قبل البدء بأي نظام غذائي جديد، خاصة إذا كنت:
              </p>
              <ul className="list-disc pr-6 space-y-2">
                <li>حاملاً أو مرضعة</li>
                <li>تعاني من أمراض مزمنة</li>
                <li>تتناول أي أدوية</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">التعديلات على الشروط</h2>
              <p>
                نحتفظ بالحق في تعديل هذه الشروط في أي وقت. ستكون التعديلات سارية فور نشرها على الموقع.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">القانون الحاكم</h2>
              <p>
                تخضع هذه الشروط وتُفسر وفقاً لقوانين جمهورية مصر العربية.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
              <p>
                لأي استفسارات حول هذه الشروط، يرجى التواصل معنا عبر واتساب.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
