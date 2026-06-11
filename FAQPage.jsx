import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function FAQPage() {
  // بيانات الأسئلة
  const faqs = [
    { q: "Non consectetur a erat nam at lectus urna duis?", a: "Feugiat pretium nibh ipsum consequat. Tempus iaculis urna id volutpat lacus laoreet non curabitur gravida. Venenatis lectus magna fringilla urna porttitor rhoncus dolor purus non.." },
    { q: "Feugiat scelerisque varius morbi enim nunc faucibus?", a: "Dolor sit amet consectetur adipiscing elit pellentesque habitant morbi. Id interdum velit laoreet id donec ultrices. Fringilla phasellus faucibus scelerisque eleifend donec pretium. Est pellentesque elit ullamcorper dignissim. Mauris ultrices eros in cursus turpis massa tincidunt dui.." },
    { q: "Dolor sit amet consectetur adipiscing elit pellentesque?", a: "Eleifend mi in nulla posuere sollicitudin aliquam ultrices sagittis orci. Faucibus pulvinar elementum integer enim. Sem nulla pharetra diam sit amet nisl suscipit. Rutrum tellus pellentesque eu tincidunt. Lectus urna duis convallis convallis tellus. Urna molestie at elementum eu facilisis sed odio morbi quis." },
    { q: "Ac odio tempor orci dapibus. Aliquam eleifend mi in nulla?", a: "Dolor sit amet consectetur adipiscing elit pellentesque habitant morbi. Id interdum velit laoreet id donec ultrices. Fringilla phasellus faucibus scelerisque eleifend donec pretium. Est pellentesque elit ullamcorper dignissim. Mauris ultrices eros in cursus turpis massa tincidunt dui.." },
    { q: "Tempus quam pellentesque nec nam aliquam sem et tortor??", a: "Molestie a iaculis at erat pellentesque adipiscing commodo. Dignissim suspendisse in est ante in. Nunc vel risus commodo viverra maecenas accumsan. Sit amet nisl suscipit adipiscing bibendum est. Purus gravida quis blandit turpis cursus in." },
    { q: "Perspiciatis quod quo quos nulla quo illum ullam?", a: "Enim ea facilis quaerat voluptas quidem et dolorem. Quis et consequatur non sed in suscipit sequi. Distinctio ipsam dolore et.." },
  ];

  // الحالة لتتبع السؤال المفتوح حالياً
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    // إذا ضغط على نفس السؤال وهو مفتوح، نقفله. وإلا نفتحه
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white py-16 px-6">
      
      {/* 1. العنوان */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Frequently Asked Questions</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>
      </div>

      {/* 2. التنقل */}
      <nav className="max-w-3xl mx-auto border-t border-gray-200 pt-8 mb-16 text-sm text-gray-500">
        <Link to="/" className="hover:text-teal-600">Home</Link> 
        <span className="mx-2">/</span> 
        <span className="text-gray-900 font-medium">Faq</span>
      </nav>

      {/* 3. قائمة الأسئلة */}
      <section className="max-w-3xl mx-auto space-y-4">
        {faqs.map((item, index) => (
          <div 
            key={index} 
            className={`border border-gray-100 rounded-2xl p-6 shadow-sm transition-all duration-300 cursor-pointer ${activeIndex === index ? 'border-teal-500' : 'hover:border-teal-500'}`}
            onClick={() => toggleFAQ(index)}
          >
            {/* السؤال والسهم */}
            <div className="flex justify-between items-center">
              <h3 className={`text-lg font-bold transition-colors ${activeIndex === index ? 'text-teal-600' : 'text-gray-900'}`}>
                {item.q}
              </h3>
              <span className={`text-teal-600 transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : 'rotate-0'}`}>
                ▼
              </span>
            </div>
            
            {/* الإجابة */}
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeIndex === index ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
              <p className="text-gray-600 leading-relaxed">{item.a}</p>
            </div>
          </div>
        ))}
      </section>
      
    </div>
  );
}