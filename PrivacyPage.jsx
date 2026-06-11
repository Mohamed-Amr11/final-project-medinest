import React from 'react';
import { Link } from 'react-router-dom';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-12 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* 1. العنوان والفقرة التعريفية */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Privacy</h1>
          <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Odio et unde deleniti. Deserunt numquam exercitationem. 
            Officiis quo odio sint voluptas consequatur ut a odio voluptatem. 
            Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. 
            Sit quaerat ipsum dolorem.
          </p>
        </div>

        {/* 2. التنقل (Breadcrumbs) */}
        <nav className="flex items-center text-sm text-gray-500 mb-8 border-b border-gray-100 pb-4">
          <Link to="/" className="hover:text-[#009688] transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">Privacy</span>
        </nav>

        {/* 3. صندوق التاريخ */}
        <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-[#009688] shadow-sm mb-12">
          <p className="font-bold text-gray-800">
            Last updated: <span className="font-normal text-gray-600">December 15, 2024</span>
          </p>
        </div>

        {/* 4. تفاصيل المحتوى */}
        <div className="text-gray-700 space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-teal-500 inline-block">Information We Collect</h2>
            <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <h3 className="font-bold text-lg mb-2">Personal Information</h3>
            <ul className="list-disc pl-6 space-y-2 mb-6">
              <li>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum</li>
              <li>Excepteur sint occaecat cupidatat non proident sunt in culpa</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-teal-500 inline-block">How We Use Your Information</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <h4 className="font-bold text-xl mb-4">Primary Uses</h4>
              <ol className="list-decimal pl-6 space-y-3">
                <li>Similique sunt in culpa qui officia deserunt mollitia</li>
                <li>Et harum quidem rerum facilis est et expedita distinctio</li>
              </ol>
            </div>
          </section>
          {/* 5. قسم Information Sharing and Disclosure */}
<section className="mb-12">
  <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-teal-500 inline-block">
    Information Sharing and Disclosure
  </h2>
  <p className="mb-8 text-gray-700">
    Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
  </p>

  {/* صندوق We Never Sell Your Data */}
  <div className="bg-[#009688] text-white rounded-xl p-10 text-center shadow-lg">
    <div className="text-4xl mb-4">🛡️</div>
    <h3 className="text-2xl font-bold mb-2">We Never Sell Your Data</h3>
    <p className="opacity-90 max-w-xl mx-auto">
      Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam nisi ut aliquid ex ea commodi consequatur.
    </p>
  </div>
</section>

{/* 6. قسم Data Security */}
<section className="mb-12">
  <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-teal-500 inline-block">
    Data Security
  </h2>
  <p className="mb-8 text-gray-700">
    Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.
  </p>

  {/* كروت التشفير والتخزين */}
  <div className="grid md:grid-cols-2 gap-6">
    {/* كارت Encryption */}
    <div className="border border-gray-200 rounded-xl p-8 text-center hover:shadow-md transition-shadow">
      <div className="text-3xl text-[#009688] mb-4">🔒</div>
      <h3 className="font-bold text-xl mb-2">Encryption</h3>
      <p className="text-gray-600">Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt.</p>
    </div>

    {/* كارت Secure Storage */}
    <div className="border border-gray-200 rounded-xl p-8 text-center hover:shadow-md transition-shadow">
      <div className="text-3xl text-[#009688] mb-4">💾</div>
      <h3 className="font-bold text-xl mb-2">Secure Storage</h3>
      <p className="text-gray-600">Mollitia animi id est laborum et dolorum fuga et harum quidem rerum facilis.</p>
    </div>
  </div>
</section>
{/* 7. قسم Your Rights */}
<section className="mb-12">
  <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-teal-500 inline-block">
    Your Rights
  </h2>
  <p className="mb-8 text-gray-700">
    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore veritatis.
  </p>

  <div className="space-y-4">
    {/* حق الوصول */}
    <div className="border border-teal-500 rounded-lg p-6 flex items-center shadow-sm">
      <div className="text-2xl text-teal-600 mr-4">👁️</div>
      <div>
        <h3 className="font-bold text-lg">Right to Access</h3>
        <p className="text-gray-600">Et quasi architecto beatae vitae dicta sunt explicabo nemo enim ipsam voluptatem.</p>
      </div>
    </div>
    
    {/* حق التصحيح */}
    <div className="border border-gray-200 rounded-lg p-6 flex items-center shadow-sm">
      <div className="text-2xl text-teal-600 mr-4">✏️</div>
      <div>
        <h3 className="font-bold text-lg">Right to Rectification</h3>
        <p className="text-gray-600">Quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni.</p>
      </div>
    </div>

    {/* حق المسح */}
    <div className="border border-gray-200 rounded-lg p-6 flex items-center shadow-sm">
      <div className="text-2xl text-teal-600 mr-4">🗑️</div>
      <div>
        <h3 className="font-bold text-lg">Right to Erasure</h3>
        <p className="text-gray-600">Dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est.</p>
      </div>
    </div>
  </div>
</section>

{/* 8. قسم Cookies and Tracking */}
<section className="mb-12">
  <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-teal-500 inline-block">
    Cookies and Tracking
  </h2>
  <p className="mb-8 text-gray-700">
    Qui dolorem ipsum quia dolor sit amet consectetur adipisci velit sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
  </p>

  <h3 className="text-xl font-bold mb-4">Types of Cookies We Use</h3>
  <div className="overflow-x-auto border border-gray-200 rounded-lg">
    <table className="w-full text-left">
      <thead className="bg-gray-50 border-b border-gray-200">
        <tr>
          <th className="p-4 font-bold">Cookie Type</th>
          <th className="p-4 font-bold">Purpose</th>
          <th className="p-4 font-bold">Duration</th>
        </tr>
      </thead>
      <tbody>
        <tr className="border-b border-gray-100">
          <td className="p-4 font-medium">Essential</td>
          <td className="p-4 text-gray-600">Ut enim ad minima veniam quis nostrum</td>
          <td className="p-4 text-gray-600">Session</td>
        </tr>
        <tr className="border-b border-gray-100">
          <td className="p-4 font-medium">Analytics</td>
          <td className="p-4 text-gray-600">Exercitationem ullam corporis suscipit</td>
          <td className="p-4 text-gray-600">2 Years</td>
        </tr>
        <tr>
          <td className="p-4 font-medium">Marketing</td>
          <td className="p-4 text-gray-600">Laboriosam nisi ut aliquid ex ea commodi</td>
          <td className="p-4 text-gray-600">1 Year</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>
{/* 9. قسم Changes to This Privacy Policy */}
<section className="mb-12">
  <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-teal-500 inline-block">
    Changes to This Privacy Policy
  </h2>
  <p className="mb-8 text-gray-700">
    Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.
  </p>

  {/* صندوق Contact Us */}
  <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 shadow-sm">
    <h3 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h3>
    <p className="text-gray-600 mb-6 max-w-2xl">
      Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollitia animi id est laborum sed ut perspiciatis unde omnis.
    </p>

    <div className="space-y-4">
      <div className="flex items-center text-gray-700">
        <span className="mr-3 text-teal-600">📧</span>
        <span>privacy@example.com</span>
      </div>
      <div className="flex items-center text-gray-700">
        <span className="mr-3 text-teal-600">📍</span>
        <span>1234 Privacy Street, Legal City, LC 12345</span>
      </div>
      <div className="flex items-center text-gray-700">
        <span className="mr-3 text-teal-600">📞</span>
        <span>+1 (555) 123-4567</span>
      </div>
    </div>
  </div>
</section>
        </div>

      </div>
    </div>
  );
}