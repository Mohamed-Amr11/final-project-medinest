import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeartbeat, FaEye, FaShieldAlt, FaCalendarCheck, FaPhoneAlt, FaCheckCircle } from 'react-icons/fa';

export default function DepartmentDetails() {
  const services = [
    { icon: <FaHeartbeat />, title: "Cardiac Surgery", desc: "Donec rutrum congue leo eget malesuada vestibulum ac diam sit amet quam." },
    { icon: <FaEye />, title: "Diagnostic Testing", desc: "Curabitur arcu erat accumsan id imperdiet et porttitor at sem mauris blandit." },
    { icon: <FaShieldAlt />, title: "Preventive Care", desc: "Nulla quis lorem ut libero malesuada feugiat cras ultricies ligula sed magna." },
  ];

  const expertPoints = [
    "State-of-the-art cardiac catheterization laboratory",
    "Advanced imaging and diagnostic capabilities",
    "Minimally invasive surgical procedures",
    "Comprehensive rehabilitation programs"
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow py-16 px-6">
        
        {/* العنوان والوصف الرئيسي */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-[#0d233a] mb-4">Department Details</h1>
          <p className="max-w-2xl mx-auto text-gray-600 leading-relaxed">
            Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem. 
          </p>
        </div>

        {/* Breadcrumbs */}
        <div className="w-full bg-gray-50 py-4 px-6 border-y mb-10 text-left">
          <div className="max-w-7xl mx-auto text-sm">
            <Link to="/" className="text-[#009688] hover:underline">Home</Link>
            <span className="text-gray-400 mx-2">/</span>
            <span className="text-gray-600">Department Details</span>
          </div>
        </div>

        {/* زرار القسم مع النص الوصفي المضاف تحته */}
        <div className="px-6 mb-16 max-w-7xl mx-auto">
          <button className="flex items-center gap-2 bg-[#009688] text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-[#00796b] transition-all">
            <FaHeartbeat /> Cardiology
          </button>
          <div className="mt-8">
            <h2 className="text-3xl font-bold text-[#0d233a] mb-4">Comprehensive Heart Care Center</h2>
            <p className="text-gray-600 max-w-3xl leading-relaxed">
              Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
              Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante.
            </p>
          </div>
        </div>

        {/* قسم الخدمات المتخصصة */}
        <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6 mb-24">
          <div>
            <h2 className="text-2xl font-bold text-[#0d233a] mb-8">Specialized Services</h2>
            <div className="space-y-6">
              {services.map((service, index) => (
                <Link to="/services" key={index} className="flex gap-4 p-4 border-l-4 border-[#009688] bg-gray-50 rounded-r-lg hover:bg-gray-100 transition-all cursor-pointer block">
                  <div className="text-[#009688] text-2xl mt-1">{service.icon}</div>
                  <div>
                    <h3 className="font-bold text-[#0d233a]">{service.title}</h3>
                    <p className="text-gray-600 text-sm">{service.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div className="relative inline-block mt-10 md:mt-0">
            <img src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/cardiology-3.webp" alt="Heart Care" className="rounded-2xl shadow-lg w-full h-auto" />
          </div>
        </section>

        {/* قسم Expert Care المضاف في النهاية */}
        <section className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 px-6 mb-24">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold text-[#0d233a] mb-6">Expert Care You Can Trust</h2>
            <p className="text-gray-600 mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <ul className="space-y-4">
              {expertPoints.map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <FaCheckCircle className="text-[#009688]" /> {point}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="space-y-8">
            <div className="bg-gray-50 p-6 rounded-xl border">
              <h3 className="font-bold text-[#0d233a] mb-4 border-b pb-2">Department Hours</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between"><span>Monday - Friday</span> <span>7:00 AM - 8:00 PM</span></div>
                <div className="flex justify-between"><span>Saturday</span> <span>8:00 AM - 5:00 PM</span></div>
                <div className="flex justify-between font-bold text-[#009688]"><span>Sunday</span> <span>Emergency Only</span></div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl border">
              <h3 className="font-bold text-[#0d233a] mb-4 border-b pb-2">Quick Links</h3>
              <ul className="space-y-3 text-[#009688] text-sm">
                <li><Link to="/services" className="hover:underline">→ All Cardiology Services</Link></li>
                <li><Link to="/specialists" className="hover:underline">→ Meet Our Specialists</Link></li>
                <li><Link to="/insurance" className="hover:underline">→ Insurance Information</Link></li>
              </ul>
            </div>
          </div>
        </section>

        {/* زرار الحجز والطوارئ */}
        <section className="max-w-7xl mx-auto px-6 py-12 border-t flex flex-col md:flex-row items-center justify-start gap-8">
          <Link to="/appointment" className="flex items-center gap-3 bg-[#009688] text-white px-8 py-4 rounded-lg font-bold shadow-lg hover:bg-[#00796b] transition-all">
            <FaCalendarCheck className="text-xl" /> Book Appointment
          </Link>
          <div className="text-left">
             <p className="text-gray-500 uppercase text-xs tracking-widest font-bold">EMERGENCY LINE</p>
             <p className="text-2xl font-bold text-[#009688] flex items-center gap-2">
               <FaPhoneAlt /> +1 (555) 987-6543
             </p>
          </div>
        </section>
        
      </main>
    </div>
  );
}