import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaClock, FaUserMd, FaPhoneAlt, FaCalendarPlus, FaUser, FaCheckCircle, FaHeartbeat } from 'react-icons/fa';

function AppointmentHeader() {
  return (
    <section className="py-16 text-center bg-white">
      <h1 className="text-4xl font-bold text-[#0d233a] mb-4">Appointment</h1>
      <p className="text-gray-500 max-w-2xl mx-auto px-6">
        Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.
      </p>
      <div className="mt-6 text-sm text-gray-600">
        <Link to="/" className="text-[#009688] hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <span>Appointment</span>
      </div>
    </section>
  );
}

function OnlineBooking() {
  const features = [
    { icon: <FaCalendarAlt />, title: "Flexible Scheduling", desc: "Choose from available time slots that fit your busy schedule" },
    { icon: <FaClock />, title: "Quick Response", desc: "Get confirmation within 15 minutes of submitting your request" },
    { icon: <FaUserMd />, title: "Expert Medical Care", desc: "Board-certified doctors and specialists at your service" }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-[#0d233a] mb-6">Quick & Easy Online Booking</h2>
          <p className="text-gray-600 mb-10">Book your appointment in just a few simple steps. Our healthcare professionals are ready to provide you with the best medical care tailored to your needs.</p>
          
          <div className="space-y-8 mb-10">
            {features.map((f, i) => (
              <div key={i} className="flex gap-4">
                <div className="text-[#009688] bg-teal-50 p-4 rounded-full h-fit text-xl">{f.icon}</div>
                <div>
                  <h4 className="font-bold text-[#0d233a]">{f.title}</h4>
                  <p className="text-gray-500 text-sm">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#e0f2f1] p-6 rounded-lg flex items-center gap-4">
            <FaPhoneAlt className="text-[#009688] text-2xl" />
            <div>
              <p className="font-bold text-[#0d233a]">Emergency Hotline</p>
              <p className="text-[#009688] font-bold">Call +1 (555) 911-4567 for urgent medical assistance</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <form className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Your Full Name" className="p-4 border rounded-lg outline-none focus:border-[#009688]" />
            <input type="email" placeholder="Your Email" className="p-4 border rounded-lg outline-none focus:border-[#009688]" />
            <input type="tel" placeholder="Your Phone Number" className="p-4 border rounded-lg outline-none focus:border-[#009688]" />
            <select className="p-4 border rounded-lg outline-none text-gray-500 focus:border-[#009688]"><option>Select Department</option></select>
            <input type="date" className="p-4 border rounded-lg outline-none text-gray-500 focus:border-[#009688]" />
            <select className="p-4 border rounded-lg outline-none text-gray-500 focus:border-[#009688]"><option>Select Doctor</option></select>
            <textarea placeholder="Please describe your symptoms or reason for visit (optional)" className="col-span-2 p-4 border rounded-lg h-32 outline-none focus:border-[#009688]"></textarea>
            <button className="col-span-2 bg-[#009688] text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-[#00796b] transition">
              <FaCalendarPlus /> Book Appointment
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function AppointmentSteps() {
  const steps = [
    { num: 1, icon: <FaUser />, title: "Fill Details", desc: "Provide your personal information and select your preferred department" },
    { num: 2, icon: <FaCalendarAlt />, title: "Choose Date", desc: "Select your preferred date and time slot from available options" },
    { num: 3, icon: <FaCheckCircle />, title: "Confirmation", desc: "Receive instant confirmation and appointment details via email or SMS" },
    { num: 4, icon: <FaHeartbeat />, title: "Get Treatment", desc: "Visit our clinic at your scheduled time and receive quality healthcare" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="text-center group">
              <div className="w-12 h-12 bg-[#009688] text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-6">
                {step.num}
              </div>
              <div className="text-[#009688] text-4xl mb-6 flex justify-center">{step.icon}</div>
              <h3 className="text-xl font-bold text-[#0d233a] mb-3">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AppointmentPage() {
  return (
    <div className="bg-white">
      <AppointmentHeader />
      <OnlineBooking />
      <AppointmentSteps />
    </div>
  );
}