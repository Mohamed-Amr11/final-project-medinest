import React from 'react';
import { Link } from 'react-router-dom';

export default function Departments() {
  const departmentsData = [
    { title: 'Cardiology', sub: 'HEART & VASCULAR', desc: 'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae', tags: ['24/7 EMERGENCY', 'ADVANCED DIAGNOSTICS'], icon: '❤️', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/cardiology-2.webp' },
    { title: 'Neurology', sub: 'BRAIN & NERVOUS SYSTEM', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', tags: ['MRI AVAILABLE', 'SPECIALIST TEAM'], icon: '🧠', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/neurology-3.webp' },
    { title: 'Orthopedics', sub: 'BONES & JOINTS', desc: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute.', tags: ['SPORTS MEDICINE', 'JOINT REPLACEMENT'], icon: '🦴', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/orthopedics-4.webp' },
    { title: 'Pediatrics', sub: 'CHILDREN\'S HEALTH', desc: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum sed.', tags: ['CHILD-FRIENDLY', 'VACCINATION CENTER'], icon: '👶', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/pediatrics-2.webp' },
    { title: 'Laboratory', sub: 'DIAGNOSTIC SERVICES', desc: 'Nulla facilisi morbi tempus iaculis urna id volutpat lacus laoreet non curabitur gravida arcu ac tortor dignissim.', tags: ['QUICK RESULTS', 'DIGITAL REPORTS'], icon: '🔬', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/laboratory-3.webp' },
    { title: 'Emergency', sub: '24/7 CRITICAL CARE', desc: 'Convallis tellus id interdum velit laoreet id donec ultrices tincidunt arcu non sodales neque sodales ut etiam.', tags: ['ROUND-THE-CLOCK', 'TRAUMA CENTER'], icon: '🚑', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/emergency-4.webp' },
  ];

  return (
    <div className="w-full bg-white antialiased">
      {/* 1. البانر (من الصورة الثانية) */}
      <section className="w-full bg-[#f8fcfc] py-16 px-6 text-center border-b border-gray-100">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0d3b4c]">Departments</h1>
        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.
        </p>
      </section>

      {/* 2. شريط المسار */}
      <div className="w-full bg-white py-4 px-6 border-b border-gray-100">
        <div className="max-w-6xl mx-auto text-sm font-medium">
          <Link to="/" className="text-[#009688] hover:underline">Home</Link>
          <span className="text-gray-400 mx-2">/</span>
          <span className="text-gray-500">Departments</span>
        </div>
      </div>

      {/* 3. شبكة الـ 6 أقسام (من الصورة الأولى) */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {departmentsData.map((d, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
              <div className="p-10">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-blue-50 text-[#00a8cc] rounded-xl flex items-center justify-center text-2xl font-bold">{d.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#0d3b4c]">{d.title}</h3>
                    <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">{d.sub}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-base mb-8 leading-relaxed">{d.desc}</p>
                <div className="flex gap-2">
                  {d.tags.map((t, idx) => (
                    <span key={idx} className="bg-teal-50 text-[#009688] text-xs font-bold px-4 py-2 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
              <img src={d.img} alt={d.title} className="w-full h-64 object-cover" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}