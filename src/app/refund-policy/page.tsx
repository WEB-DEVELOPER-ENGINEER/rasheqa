import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'سياسة الاسترجاع | رشيقة',
  description: 'سياسة استرجاع المال وضمان الرضا في منصة رشيقة',
};

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <div className="pt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">سياسة الاسترجاع</h1>
          
          <div className="bg-[#7DD6A5]/10 border border-[#7DD6A5] rounded-xl p-6 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">💯</span>
              <h2 className="text-xl font-bold text-gray-900">ضمان استرجاع المال 14 يوم</h2>
            </div>
            <p className="text-gray-700">
              نحن واثقون من جودة محتوانا! إذا لم تكن راضياً لأي سبب، يمكنك استرجاع أموالك كاملة خلال 14 يوماً من تاريخ الشراء.
            </p>
          </div>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-8">
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">متى يمكنك طلب الاسترجاع؟</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>خلال 14 يوماً من تاريخ الشراء</li>
                <li>إذا لم يكن المحتوى كما توقعت</li>
                <li>إذا لم يناسب احتياجاتك</li>
                <li>لأي سبب آخر - لا نسأل لماذا!</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">كيفية طلب الاسترجاع</h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <ol className="list-decimal pr-6 space-y-4">
                  <li>
                    <strong>تواصل معنا عبر واتساب</strong>
                    <p className="text-gray-600">أرسل لنا رسالة تحتوي على رقم الطلب وطلب الاسترجاع</p>
                  </li>
                  <li>
                    <strong>التحقق من الطلب</strong>
                    <p className="text-gray-600">سنتحقق من أن الطلب ضمن فترة الـ 14 يوم</p>
                  </li>
                  <li>
                    <strong>تأكيد الاسترجاع</strong>
                    <p className="text-gray-600">سنؤكد لك موافقتنا على الاسترجاع</p>
                  </li>
                  <li>
                    <strong>استلام المبلغ</strong>
                    <p className="text-gray-600">سيتم إرسال المبلغ خلال 3-5 أيام عمل عبر نفس طريقة الدفع</p>
                  </li>
                </ol>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">ماذا يحدث بعد الاسترجاع؟</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>سيتم إلغاء رابط الوصول الخاص بك فوراً</li>
                <li>لن تتمكن من الوصول للمحتوى بعد ذلك</li>
                <li>سيتم استرجاع كامل المبلغ المدفوع</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">حالات لا يُقبل فيها الاسترجاع</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>بعد مرور 14 يوماً من تاريخ الشراء</li>
                <li>إذا تم انتهاك شروط الاستخدام (مثل مشاركة المحتوى)</li>
                <li>إذا كان طلب الاسترجاع متكرراً بشكل مشبوه</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">المبلغ المسترجع</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>سيتم استرجاع <strong>كامل المبلغ</strong> المدفوع</li>
                <li>لا توجد رسوم خفية أو خصومات</li>
                <li>طريقة الاسترجاع: تحويل Instapay أو المحفظة الإلكترونية</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">مدة الاسترجاع</h2>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-3 text-right">المرحلة</th>
                    <th className="border p-3 text-right">المدة</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-3">مراجعة الطلب</td>
                    <td className="border p-3">خلال 24 ساعة</td>
                  </tr>
                  <tr>
                    <td className="border p-3">الموافقة على الاسترجاع</td>
                    <td className="border p-3">خلال 48 ساعة</td>
                  </tr>
                  <tr>
                    <td className="border p-3">تحويل المبلغ</td>
                    <td className="border p-3">3-5 أيام عمل</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">التزامنا</h2>
              <p>
                نلتزم بتقديم أفضل تجربة لعملائنا. إذا واجهت أي مشكلة أو كان لديك أي استفسار، لا تتردد في التواصل معنا. رضاك هو أولويتنا!
              </p>
            </section>

            <section className="bg-[#286CAF]/5 rounded-xl p-6">
              <h2 className="text-xl font-bold text-[#286CAF] mb-4">تواصل معنا</h2>
              <p className="mb-4">لطلب الاسترجاع أو الاستفسار، تواصل معنا عبر واتساب:</p>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد طلب استرجاع للطلب رقم: ')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                تواصل عبر واتساب
              </a>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
