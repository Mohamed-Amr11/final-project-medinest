import React from 'react';

export default function AboutBrief() {
  return (
    <section className="w-full bg-white py-16 px-6">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        
        {/* العنوان الرئيسي بلون التيل الغامق المائل للأزرق */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#0f5b66] tracking-tight">
          Excellence in Healthcare Since 1985
        </h2>
        
        {/* النص الوصفي الرمادي الخفيف والمتوسط في النص */}
        <p className="text-gray-500 text-sm md:text-base leading-relaxed font-normal max-w-2xl mx-auto">
          We are committed to providing world-class medical care through 
          innovation, compassion, and unwavering dedication to our 
          patients' wellbeing and recovery.
        </p>
        
      </div>
    </section>
  );
}