import React from 'react';

export default function AboutDetails() {
  return (
    <section className="w-full bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* ================= الجزء الشمال: معرض الصور (Images Grid) ================= */}
        <div className="grid grid-cols-2 gap-4 relative">
          
          {/* بادج JCI Accredited الطاير فوق على الشمال */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm py-1.5 px-3 rounded-full shadow-md flex items-center gap-1.5 z-10 border border-gray-100">
            <span className="text-[#009688] text-xs">🏅</span>
            <span className="text-[11px] font-bold text-gray-700">JCI Accredited</span>
          </div>

          {/* الصورة الكبيرة الشمال (بتاعت المعمل) واخدة ارتفاع عمودي كامل */}
          <div className="h-[400px] rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1579152249282-9f5d271b1325?auto=format&fit=crop&w=400&q=80" 
              alt="Laboratory" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* العمود اليمين اللي شايل الصورتين الصغيرين فوق بعض */}
          <div className="grid grid-rows-2 gap-4 h-[400px]">
            {/* الصورة الصغيرة اللي فوق (الكشف على البنت) */}
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1584515901107-99d46367f5a5?auto=format&fit=crop&w=400&q=80" 
                alt="Doctor with child" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* الصورة الصغيرة اللي تحت (غرفة العمليات) */}
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=400&q=80" 
                alt="Surgery Room" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* ================= الجزء اليمين: النصوص والمميزات ================= */}
        <div className="space-y-6">
          
          {/* الكارت العلوي المميز بحدود تيل على الشمال */}
          <div className="bg-[#f4f9f9] p-5 rounded-2xl border-l-4 border-[#009688] flex items-start gap-4 shadow-sm">
            <div className="w-12 h-12 bg-[#e0f2f1] rounded-xl flex items-center justify-center text-[#009688] shrink-0">
              {/* أيقونة نبض قلب SVG */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0d233a] mb-1">Patient-Centered Approach</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Every treatment plan is carefully customized to meet individual patient needs and medical history.
              </p>
            </div>
          </div>

          {/* قائمة المميزات (Checklist) مع علامات الصح الزرقاء */}
          <ul className="space-y-3.5 pl-1">
            {[
              "Advanced diagnostic technology and imaging",
              "Board-certified physicians and specialists",
              "Comprehensive rehabilitation programs",
              "24/7 emergency and critical care services"
            ].map((text, index) => (
              <li key={index} className="flex items-center gap-3 text-sm font-medium text-gray-700">
                <span className="w-5 h-5 bg-[#e0f2f1] text-[#009688] rounded-full flex items-center justify-center text-xs shrink-0 font-bold">
                  ✓
                </span>
                {text}
              </li>
            ))}
          </ul>

          {/* قسم الأرقام والإحصائيات */}
          <div className="flex gap-12 pt-2 border-t border-gray-100">
            <div>
              <h4 className="text-3xl font-extrabold text-[#009688]">98%</h4>
              <p className="text-xs text-gray-400 font-medium mt-0.5">Patient Satisfaction</p>
            </div>
            <div>
              <h4 className="text-3xl font-extrabold text-[#009688]">35K+</h4>
              <p className="text-xs text-gray-400 font-medium mt-0.5">Lives Improved</p>
            </div>
          </div>

          {/* الأزرار السفلية الكبيرة */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="px-6 py-3.5 bg-[#009688] hover:bg-[#00796b] text-white text-xs font-bold rounded-lg shadow-sm transition-all">
              Explore Our Services
            </button>
            <button className="px-5 py-3.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold rounded-lg flex items-center gap-2 shadow-sm transition-all">
              {/* أيقونة سماعة التليفون */}
              <span className="text-[#009688] text-sm">📞</span>
              Schedule Consultation
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}