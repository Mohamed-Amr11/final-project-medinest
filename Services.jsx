import React from 'react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    { title: 'General Consultation', icon: '❤️', tag: 'PRIMARY CARE', desc: 'Comprehensive health assessments and preventive care planning for all family members.', tags: ['Health Monitoring', 'Wellness Programs', 'Preventive Care'], btnText: 'Schedule Visit →' },
    { title: 'Cardiology Services', icon: '💓', tag: 'SPECIALTY', desc: 'Advanced heart care including diagnostics, treatment, and post-operative rehabilitation.', tags: ['Heart Surgery', 'ECG Testing', 'Cardiac Rehab'], btnText: 'Book Appointment →' },
    { title: 'Laboratory Testing', icon: '🧪', tag: 'DIAGNOSTICS', desc: 'Complete range of diagnostic tests with quick turnaround times and accurate results.', tags: ['Blood Work', 'Pathology', 'Same-Day Results'], btnText: 'Order Tests →' },
    { title: 'Emergency Care', icon: '🚑', tag: 'EMERGENCY', desc: 'Round-the-clock emergency services with trauma center and critical care capabilities.', tags: ['Trauma Center', 'Critical Care', 'Emergency Surgery'], btnText: 'Call Emergency 📞', isRed: true },
    { title: 'Women\'s Health', icon: '🤱', tag: 'MATERNAL HEALTH', desc: 'Comprehensive maternal care from prenatal checkups to delivery and postnatal support.', tags: ['Prenatal Care', 'Delivery Support', 'Family Planning'], btnText: 'Learn More →' },
    { title: 'Vaccination Services', icon: '💉', tag: 'PREVENTION', desc: 'Complete immunization programs for all ages including travel vaccines and seasonal shots.', tags: ['Travel Vaccines', 'Flu Shots', 'Child Immunizations'], btnText: 'Schedule Shot →' }
  ];

  return (
    <div>
      {/* الهيدر */}
      <div className="bg-white py-16 text-center">
        <h1 className="text-4xl font-bold text-[#0d3b4c] mb-4">Services</h1>
        <p className="text-gray-500 max-w-lg mx-auto">
          Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.
        </p>
      </div>

      <div className="bg-gray-50 py-4 px-6 mb-8">
        <div className="max-w-7xl mx-auto text-sm">
          <Link to="/" className="text-[#009688]">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-600">Services</span>
        </div>
      </div>

      {/* الكروت مع تأثير الماوس */}
      <div className="py-8 px-6 bg-white max-w-7xl mx-auto mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, index) => (
            <div 
              key={index} 
              className="p-8 rounded-3xl border border-gray-100 shadow-sm transition-all duration-300 hover:border-[#009688] hover:shadow-2xl hover:-translate-y-3 cursor-pointer"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="w-14 h-14 bg-[#009688] rounded-full flex items-center justify-center text-white text-2xl">
                  {s.icon}
                </div>
                <span className="text-[10px] font-bold text-[#009688] bg-[#e6f4f3] px-3 py-1 rounded-full">{s.tag}</span>
              </div>
              <h3 className="text-2xl font-bold text-[#0d3b4c] mb-3">{s.title}</h3>
              <p className="text-gray-600 mb-6 text-sm">{s.desc}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {s.tags.map((tag, i) => (
                  <span key={i} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>
              <Link 
                to="/service-details" 
                className={`block text-center w-full py-3 rounded-full font-bold transition border border-[#009688] ${s.isRed ? 'bg-red-600 border-red-600 text-white hover:bg-red-700' : 'bg-white text-[#009688] hover:bg-[#009688] hover:text-white'}`}
              >
                {s.btnText}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* الجزء الأخير */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="bg-[#009688] rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between text-white">
          <div className="mb-6 md:mb-0">
            <h2 className="text-3xl font-bold mb-2">Need Medical Attention?</h2>
            <p className="opacity-90">Book your appointment with our qualified healthcare professionals and get the care you deserve.</p>
          </div>
          <div className="flex gap-4">
            <Link to="/appointment" className="bg-white text-[#009688] px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition">
              Book Appointment
            </Link>
            <a href="tel:+123456789" className="border border-white text-white px-6 py-3 rounded-xl font-bold hover:bg-white hover:text-[#009688] transition">
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}