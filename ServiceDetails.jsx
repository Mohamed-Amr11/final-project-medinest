import React from 'react';
import { Link } from 'react-router-dom';

// مكون قسم الحجز (Booking Section)
const BookingSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="bg-[#f0f9fa] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center">
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Schedule Your Appointment?</h2>
          <p className="text-gray-600 mb-10 max-w-lg">
            Our cardiology specialists are available for consultations Monday through Friday. Same-day appointments available for urgent cases.
          </p>
          <div className="space-y-6">
            <p className="flex items-center gap-3">✅ Office Hours: Mon-Fri: 8:00 AM - 6:00 PM</p>
            <p className="flex items-center gap-3">📞 Emergency Line: +1 (555) 123-4567</p>
            <p className="flex items-center gap-3">📍 Location: 123 Medical Center Dr, Boston, MA 02101</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full md:w-[350px] text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Book Your Visit</h3>
          <p className="text-gray-500 mb-6 text-sm">Quick and easy online scheduling</p>
          <Link to="/Appointment" className="block w-full bg-[#0097a7] text-white py-4 rounded-xl font-bold hover:bg-[#00838f] transition">
            Book Appointment
          </Link>
          <p className="mt-4 text-sm text-gray-400">Or call us at +1 (555) 123-4567</p>
        </div>
      </div>
    </section>
  );
};

// المكون الرئيسي
export default function ServiceDetails() {
  return (
    <div className="min-h-screen bg-white py-16">
      {/* 1. العنوان */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Service Details</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem.
        </p>
      </div>

      
      <nav className="max-w-5xl mx-auto border-t border-gray-200 pt-8 mb-12 text-sm text-gray-500 px-6">
        <Link to="/" className="hover:text-teal-600">Home</Link> / <span className="text-gray-900 font-medium">Service Details</span>
      </nav>

      
      <section className="grid md:grid-cols-2 gap-12 items-start py-12 max-w-5xl mx-auto px-6">
        <div className="relative">
          <img 
            src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/cardiology-3.webp" 
            alt="Cardiology" 
            className="rounded-2xl shadow-lg w-full"
          />
          <div className="absolute top-4 left-4 bg-teal-500 text-white px-4 py-1 rounded-full text-sm font-bold">Specialized Care</div>
        </div>

        <div className="flex flex-col">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Cardiology Services</h2>
          <p className="text-teal-600 font-semibold mb-6">Advanced heart care with cutting-edge technology</p>
          <p className="text-gray-700 leading-relaxed mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          
          <ul className="space-y-3 mb-8">
            {['Cardiac examinations', 'Diagnostic imaging', 'Preventive screening', 'Emergency intervention'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700">
                <span className="text-teal-600 font-bold">✓</span> {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4">
            <Link to="/booking" className="bg-teal-600 text-white py-3 rounded-lg text-center font-semibold hover:bg-teal-700 transition">
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* 4. استدعاء قسم الحجز */}
      <BookingSection />
    </div>
  );
}