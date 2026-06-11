import React from 'react';
import { Link } from 'react-router-dom';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* 1. Header القسم العلوي */}
      <div className="text-center py-16 bg-gray-50">
        <h1 className="text-5xl font-bold text-gray-900">Terms</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem. 
        </p>
      </div>

      {/* 2. Breadcrumbs */}
      <div className="max-w-4xl mx-auto px-6 py-4 text-sm text-gray-500 border-b">
        <Link to="/" className="hover:text-teal-600">Home</Link> / <span>Terms</span>
      </div>

      {/* 3. Main Content المحتوى الرئيسي */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <span className="bg-teal-50 text-teal-600 px-4 py-1 rounded-full text-sm font-semibold">
            Last Updated: February 27, 2025
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mt-4">Terms of Service</h2>
          <p className="text-gray-600 mt-2">Please read these terms of service carefully before using our services</p>
        </div>
<div className="max-w-4xl mx-auto px-6 py-12 text-gray-700 space-y-12">

  {/* 1. Agreement to Terms */}
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
    <p className="mb-4">By accessing our website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing our services.</p>
    <div className="bg-blue-50 border-l-4 border-teal-500 p-4 rounded-r-lg flex items-start">
      <span className="text-teal-600 mr-3 text-xl">ℹ️</span>
      <p className="text-sm text-gray-700">These terms apply to all users, visitors, and others who access or use our services.</p>
    </div>
  </section>

  {/* 2. Intellectual Property Rights */}
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Intellectual Property Rights</h2>
    <p className="mb-4">Our service and its original content, features, and functionality are owned by us and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.</p>
    <ul className="list-disc pl-6 space-y-2">
      <li>All content is our exclusive property</li>
      <li>You may not copy or modify the content</li>
      <li>Our trademarks may not be used without permission</li>
      <li>Content is for personal, non-commercial use only</li>
    </ul>
  </section>

  {/* 3. User Accounts */}
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Accounts</h2>
    <p className="mb-4">When you create an account with us, you must provide accurate, complete, and current information. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account.</p>
    <div className="border-l-4 border-teal-500 p-4 bg-gray-50 flex items-start">
      <span className="text-yellow-600 mr-3 text-xl">⚠️</span>
      <div>
        <p className="font-bold text-gray-900">Important Notice</p>
        <p className="text-sm">You are responsible for safeguarding the password and for all activities that occur under your account.</p>
      </div>
    </div>
  </section>

  {/* 4. Prohibited Activities */}
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Prohibited Activities</h2>
    <p className="mb-6">You may not access or use the Service for any purpose other than that for which we make it available.</p>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="flex items-center text-red-600">
        <span className="mr-3">❌</span> Systematic retrieval of data or content
      </div>
      <div className="flex items-center text-red-600">
        <span className="mr-3">❌</span> Publishing malicious content
      </div>
      <div className="flex items-center text-red-600">
        <span className="mr-3">❌</span> Engaging in unauthorized framing
      </div>
      <div className="flex items-center text-red-600">
        <span className="mr-3">❌</span> Attempting to gain unauthorized access
      </div>
    </div>
  </section>
<div className="max-w-4xl mx-auto px-6 py-12 text-gray-700 space-y-12">
  
  {/* 5. Disclaimers */}
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Disclaimers</h2>
    <p className="mb-4">Your use of our service is at your sole risk. The service is provided "AS IS" and "AS AVAILABLE" without warranties of any kind, whether express or implied.</p>
    <p className="font-semibold mb-2">We do not guarantee that:</p>
    <ul className="list-disc pl-6 space-y-1 text-teal-700">
      <li>The service will meet your requirements</li>
      <li>The service will be uninterrupted or error-free</li>
      <li>Results from using the service will be accurate</li>
      <li>Any errors will be corrected</li>
    </ul>
  </section>

  {/* 6. Limitation of Liability */}
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Limitation of Liability</h2>
    <p>In no event shall we be liable for any indirect, punitive, incidental, special, consequential, or exemplary damages arising out of or in connection with your use of the service.</p>
  </section>

  {/* 7. Indemnification */}
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Indemnification</h2>
    <p>You agree to defend, indemnify, and hold us harmless from and against any claims, liabilities, damages, losses, and expenses arising out of your use of the service.</p>
  </section>

  {/* 8. Termination */}
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Termination</h2>
    <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
  </section>

  {/* 9. Governing Law */}
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Governing Law</h2>
    <p>These Terms shall be governed by and construed in accordance with the laws of [Your Country], without regard to its conflict of law provisions.</p>
  </section>

  {/* 10. Changes to Terms */}
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Changes to Terms</h2>
    <p className="mb-6">We reserve the right to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page.</p>
    
    {/* صندوق الإشعار */}
    <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl flex items-start">
      <span className="text-2xl mr-4">🔔</span>
      <p className="text-gray-700">By continuing to access or use our service after those revisions become effective, you agree to be bound by the revised terms.</p>
    </div>
  </section>

</div>
{/* 11. Questions About Terms */}
<section className="max-w-4xl mx-auto px-6 py-12">
  <div className="bg-gray-50 border border-gray-100 p-8 rounded-2xl flex flex-col md:flex-row items-center gap-6">
    {/* أيقونة البريد */}
    <div className="bg-teal-600 p-4 rounded-xl text-white text-3xl">
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    </div>
    
    {/* نص السؤال والزر */}
    <div className="flex-1 text-left md:text-left">
      <h3 className="text-xl font-bold text-gray-900 mb-2">Questions About Terms?</h3>
      <p className="text-gray-600 mb-4">If you have any questions about these Terms, please contact us.</p>
      <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
        Contact Support
      </button>
    </div>
  </div>
</section>
</div>
        {/* يمكنك إضافة بقية الأقسام هنا باستخدام نفس التنسيق */}
      </div>
    </div>
    
  );
}
