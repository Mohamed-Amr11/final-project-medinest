import React from 'react';
import { Link } from 'react-router-dom';

export default function Doctors() {
  const doctors = [
    { name: 'Dr. Amelia Brooks', specialty: 'Cardiologist • MD, FACC', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-3.webp' },
    { name: 'Dr. Noah Turner', specialty: 'Pediatrician • DO', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-7.webp' },
    { name: 'Dr. Sofia Bennett', specialty: 'Dermatologist • MBBS, MD', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-12.webp' },
    { name: 'Dr. Ethan Cole', specialty: 'Orthopedic Surgeon • MS, FRCS', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-5.webp' },
    { name: 'Dr. Liam Carter', specialty: 'Sports Medicine • MD', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-6.webp' },
    { name: 'Dr. Maya Patel', specialty: 'Interventional Cardiologist • MD', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-10.webp' },
    { name: 'Dr. Oliver Hayes', specialty: 'Pediatric Specialist • MD', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-2.webp' },
    { name: 'Dr. Harper Lane', specialty: 'Cosmetic Dermatologist • MD', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-9.webp' }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* الهيدر */}
      <div className="py-16 text-center">
        <h1 className="text-4xl font-bold text-[#0d3b4c] mb-4">Doctors</h1>
        <p className="text-gray-500 max-w-lg mx-auto">
          Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem.
        </p>
      </div>

      {/* الفلترة */}
      <div className="pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="border border-[#e6f4f3] bg-[#f9fdfd] p-6 rounded-2xl flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-bold text-[#0d3b4c] mb-2">Search Doctors</label>
              <input type="text" placeholder="Type a name or keyword" className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:border-[#009688]" />
            </div>
            <div className="w-48">
              <label className="block text-sm font-bold text-[#0d3b4c] mb-2">Department</label>
              <select className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-[#009688]">
                <option>All Departments</option>
                <option>Cardiology</option>
                <option>Pediatrics</option>
                <option>Dermatology</option>
                <option>Orthopedics</option>
              </select>
            </div>
            <div className="w-48">
              <label className="block text-sm font-bold text-[#0d3b4c] mb-2">Location</label>
              <select className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-[#009688]">
                <option>All Locations</option>
                <option>Downtown Clinic</option>
                <option>Westside Center</option>
                <option>Riverside Campus</option>
              </select>
            </div>
            <button className="bg-[#009688] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#008577] transition">Apply Filters</button>
          </div>
        </div>
      </div>

      {/* الكروت */}
      <div className="py-8 px-6 max-w-7xl mx-auto mb-16">
        <div className="flex gap-4 mb-10 overflow-x-auto pb-2">
          {['All', 'Cardiology', 'Pediatrics', 'Dermatology', 'Orthopedics'].map((filter) => (
            <button key={filter} className={`px-6 py-2 rounded-full border ${filter === 'All' ? 'bg-[#009688] text-white border-[#009688]' : 'bg-white text-gray-600 border-gray-200 hover:border-[#009688]'}`}>
              {filter}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doc, index) => (
            <div key={index} className="rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 overflow-hidden bg-white">
              <img src={doc.img} alt={doc.name} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#0d3b4c] mb-1">{doc.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{doc.specialty}</p>
                <span className="inline-block bg-[#e6f4f3] text-[#009688] text-xs font-bold px-3 py-1 rounded-full mb-4">
                  {doc.specialty.split(' ')[0]}
                </span>
                <div className="flex gap-2">
                  <Link to="/appointment" className="flex-1 text-center bg-[#009688] text-white py-2 rounded-lg text-sm font-bold hover:bg-[#008577]">Book</Link>
                  <Link to="/profile" className="flex-1 text-center bg-gray-50 text-[#009688] py-2 rounded-lg text-sm font-bold hover:bg-gray-100">Profile</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* قسم الدكتور المميز */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-lg p-8 flex flex-col md:flex-row gap-8 items-center">
          <div className="relative w-full md:w-1/3">
            <img src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-12.webp" alt="Dr. Natalia Rivera" className="w-full h-80 object-cover rounded-2xl" />
            <div className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-full flex items-center gap-2 shadow-sm">
              <span className="w-3 h-3 bg-teal-500 rounded-full"></span>
              <span className="text-sm font-bold text-gray-700">Available this week</span>
            </div>
          </div>
          <div className="w-full md:w-2/3">
            <div className="flex flex-wrap gap-2 mb-4">
              {['Chief Surgeon', '12+ Years Experience', 'Board Certified'].map((tag) => (
                <span key={tag} className="bg-[#e6f4f3] text-[#009688] text-xs font-bold px-3 py-1 rounded-full">{tag}</span>
              ))}
            </div>
            <h2 className="text-3xl font-bold text-[#0d3b4c] mb-1">Dr. Natalia Rivera</h2>
            <p className="text-gray-500 font-medium mb-4">General Surgery • MD, FACS</p>
            <p className="text-gray-600 mb-6">Commodo incididunt aliqua minim, eiusmod in laboris nulla. Amet do occaecat quis, excepteur in magna id dolore incididunt.</p>
            <div className="flex gap-4">
              <Link to="/appointment" className="bg-[#009688] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#008577] transition">Book Appointment</Link>
              <Link to="/cv" className="border border-gray-200 text-[#0d3b4c] px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition flex items-center gap-2">📄 View CV</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}