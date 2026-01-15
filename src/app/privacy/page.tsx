import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrackPageView from '@/components/TrackPageView';

export const metadata: Metadata = {
  title: 'سياسة الخصوصية | رشيقة',
  description: 'سياسة الخصوصية وحماية البيانات لمنصة رشيقة',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <TrackPageView pageName="سياسة الخصوصية" pageType="legal" />
      
      <div className="pt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">سياسة الخصوصية</h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-8">
            <p className="text-gray-600">آخر تحديث: {new Date().toLocaleDateString('ar-EG')}</p>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">مقدمة</h2>
              <p>
                نحن في رشيقة نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح هذه السياسة كيفية جمع واستخدام وحماية معلوماتك عند استخدام موقعنا وخدماتنا.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">المعلومات التي نجمعها</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li><strong>معلومات الاتصال:</strong> الاسم، رقم الهاتف، البريد الإلكتروني</li>
                <li><strong>معلومات الطلب:</strong> تفاصيل المنتجات المشتراة، تاريخ الطلب، المبلغ المدفوع</li>
                <li><strong>معلومات الجهاز:</strong> نوع الجهاز، المتصفح، عنوان IP لأغراض الأمان وحماية المحتوى</li>
                <li><strong>معلومات الاستخدام:</strong> كيفية تفاعلك مع موقعنا ومحتوانا</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">كيف نستخدم معلوماتك</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>معالجة طلباتك وتوفير المحتوى الذي اشتريته</li>
                <li>التواصل معك بخصوص طلباتك عبر واتساب</li>
                <li>حماية المحتوى من المشاركة غير المصرح بها</li>
                <li>تحسين خدماتنا ومنتجاتنا</li>
                <li>الامتثال للمتطلبات القانونية</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">حماية المحتوى وبصمة الجهاز</h2>
              <p>
                نستخدم تقنية بصمة الجهاز (Device Fingerprinting) لربط المحتوى المشترى بجهاز واحد. هذا يساعدنا في:
              </p>
              <ul className="list-disc pr-6 space-y-2">
                <li>منع المشاركة غير المصرح بها للمحتوى</li>
                <li>حماية حقوق الملكية الفكرية</li>
                <li>ضمان تجربة عادلة لجميع العملاء</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">مشاركة المعلومات</h2>
              <p>
                نحن لا نبيع أو نشارك معلوماتك الشخصية مع أطراف ثالثة، باستثناء:
              </p>
              <ul className="list-disc pr-6 space-y-2">
                <li>مزودي الخدمات الذين يساعدوننا في تشغيل الموقع (مثل خدمات الاستضافة)</li>
                <li>عندما يكون ذلك مطلوباً بموجب القانون</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">أمان البيانات</h2>
              <p>
                نتخذ إجراءات أمنية مناسبة لحماية معلوماتك من الوصول غير المصرح به أو التعديل أو الإفصاح أو الإتلاف. تشمل هذه الإجراءات:
              </p>
              <ul className="list-disc pr-6 space-y-2">
                <li>تشفير البيانات أثناء النقل والتخزين</li>
                <li>الوصول المحدود للبيانات الشخصية</li>
                <li>مراجعات أمنية دورية</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">حقوقك</h2>
              <p>لديك الحق في:</p>
              <ul className="list-disc pr-6 space-y-2">
                <li>الوصول إلى بياناتك الشخصية</li>
                <li>تصحيح البيانات غير الدقيقة</li>
                <li>طلب حذف بياناتك (مع مراعاة التزاماتنا القانونية)</li>
                <li>الاعتراض على معالجة بياناتك</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">ملفات تعريف الارتباط (Cookies)</h2>
              <p>
                نستخدم ملفات تعريف الارتباط لتحسين تجربتك على موقعنا. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">التغييرات على هذه السياسة</h2>
              <p>
                قد نقوم بتحديث هذه السياسة من وقت لآخر. سنقوم بإخطارك بأي تغييرات جوهرية عن طريق نشر السياسة الجديدة على هذه الصفحة.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
              <p>
                إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا عبر واتساب.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
