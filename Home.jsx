import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeartbeat, FaBrain, FaSyringe, FaChild, FaEye, FaStethoscope, FaCheckCircle, FaSearch, FaMapMarkerAlt, FaShieldAlt, FaPhoneAlt } from 'react-icons/fa';

// --- الدوال الفرعية ---

export function AboutBrief() {
  
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* الجزء الشمال: الصورة والكروت اللي فوقها */}
        <div className="relative w-full">
          <img 
            src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-8.webp" 
            alt="Doctor" 
            className="w-full h-[550px] object-cover rounded-[2rem]"
          />
          
          {/* كارت الطوارئ */}
          <div className="absolute top-8 left-8 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4">
            <div className="bg-teal-100 p-3 rounded-full text-teal-600 text-xl">📞</div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold">24/7 Emergency</p>
              <p className="font-bold text-gray-900 text-lg">+1 (555) 911-2468</p>
            </div>
          </div>

          {/* كارت الإحصائيات */}
          <div className="absolute bottom-8 right-8 bg-white p-6 rounded-2xl shadow-xl flex gap-10">
            <div>
              <h4 className="text-3xl font-bold text-teal-600">25K+</h4>
              <p className="text-sm text-gray-500">Patients Treated</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-teal-600">98%</h4>
              <p className="text-sm text-gray-500">Satisfaction Rate</p>
            </div>
          </div>
        </div>

        {/* الجزء اليمين: النصوص والعدادات */}
        <div className="flex flex-col justify-center">
          <span className="inline-block text-teal-600 font-bold bg-teal-50 px-5 py-2 rounded-full text-sm mb-6 w-fit">
            TRUSTED HEALTHCARE PROVIDER
          </span>
          <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-8">
            Excellence in Medical Care Since 1985
          </h1>
          <p className="text-gray-600 text-lg mb-10 leading-relaxed">
            Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Pellentesque in ipsum id orci porta dapibus. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus.
          </p>

          <div className="grid grid-cols-3 gap-8 mb-10 border-t border-gray-100 pt-8">
            <div>
              <h3 className="text-4xl font-bold text-gray-900">35+</h3>
              <p className="text-gray-500">Years Experience</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-gray-900">150+</h3>
              <p className="text-gray-500">Medical Specialists</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-gray-900">12</h3>
              <p className="text-gray-500">Clinic Locations</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-5">
            <Link to="/Home" className="bg-teal-600 text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-teal-700 transition-all">
              Schedule Consultation
            </Link>
            <button className="flex items-center gap-3 border-2 border-gray-200 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all">
              ▶ Watch Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


export function AboutDetails() {
  return (
   
    <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
      
      {/* الجزء الشمال: الصور */}
      <div className="grid grid-cols-2 gap-4">
        <img src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/facilities-6.webp" />
        <img src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/consultation-3.webp" alt="Doctor" className="rounded-2xl h-48 w-full object-cover" />
        <img src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/surgery-2.webp" />
        <img src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/surgery-2.webp" />
      </div>

      {/* الجزء اليمين: المحتوى */}
      <div>
        <div className="bg-teal-50 p-6 rounded-2xl mb-8">
          <h3 className="font-bold text-xl text-teal-900 mb-2">Patient-Centered Approach</h3>
          <p className="text-gray-600">Every treatment plan is carefully customized to meet individual patient needs and medical history.</p>
        </div>

        <ul className="space-y-4 mb-8">
          {['Advanced diagnostic technology and imaging', 'Board-certified physicians and specialists', 'Comprehensive rehabilitation programs', '24/7 emergency and critical care services'].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
              <span className="text-teal-600">✔</span> {item}
            </li>
          ))}
        </ul>

        <div className="flex gap-8 mb-8">
          <div>
            <h2 className="text-4xl font-bold text-teal-900">98%</h2>
            <p className="text-gray-500">Patient Satisfaction</p>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-teal-900">35K+</h2>
            <p className="text-gray-500">Lives Improved</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          {/* هنا الربط بصفحة الـ About */}
          <Link to="/about" className="bg-teal-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-teal-700 transition">
            Explore Our Services
          </Link>
          <Link to="/Contact" className="bg-teal-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-teal-700 transition">
             Schedule Consultation 
          </Link>
        </div>
      </div>
    </section>
  );
}
export function FeaturedDepartments() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#0d233a] mb-4">Featured Departments</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
         Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit. 
        </p>
          <div className="w-20 h-1 bg-[#009688] mx-auto"></div>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-[#009688] font-bold tracking-widest text-xs uppercase">EMERGENCY MEDICINE</span>
            <h3 className="text-4xl font-bold text-[#0d233a] leading-tight">24/7 Emergency Care Services</h3>
             <p className="text-gray-500 max-w-3xl mx-auto mb-20 text-sm md:text-base">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </p>
            <ul className="space-y-4">
              {["24/7 Emergency Response", "Advanced Life Support", "Trauma Care Specialists"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium"><FaCheckCircle className="text-[#009688]" /> {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/emergency-3.webp" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const depts = [
    { icon: <FaHeartbeat size={35}/>, title: "Cardiology", c1: "15+ SPECIALISTS", c2: "500+ PROCEDURES" },
    { icon: <FaBrain size={35}/>, title: "Neurology", c1: "8+ SPECIALISTS", c2: "200+ TREATMENTS" },
    { icon: <FaSyringe size={35}/>, title: "Surgery", c1: "12+ SURGEONS", c2: "1000+ OPERATIONS" },
    { icon: <FaChild size={35}/>, title: "Pediatrics", c1: "10+ PEDIATRICIANS", c2: "2000+ YOUNG PATIENTS" },
    { icon: <FaEye size={35}/>, title: "Ophthalmology", c1: "6+ EYE DOCTORS", c2: "800+ EYE EXAMS" },
    { icon: <FaStethoscope size={35}/>, title: "Dermatology", c1: "7+ DERMATOLOGISTS", c2: "600+ SKIN TREATMENTS" }
  ];
     <p className="text-gray-500 max-w-3xl mx-auto mb-20 text-sm md:text-base">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </p>
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {depts.map((d, i) => (
          <div key={i} className="p-10 rounded-lg bg-white shadow-sm border-2 border-transparent hover:border-blue-500 hover:shadow-xl transition-all duration-300">
            <div className="text-[#009688] mb-6">{d.icon}</div>
            <h3 className="text-2xl font-bold mb-4">{d.title}</h3>
            <div className="flex gap-8 border-t pt-6">
              <div><p className="text-xl font-bold text-[#009688]">{d.c1.split(' ')[0]}</p><p className="text-[9px] font-bold text-gray-400">{d.c1.split(' ').slice(1).join(' ')}</p></div>
              <div><p className="text-xl font-bold text-[#009688]">{d.c2.split(' ')[0]}</p><p className="text-[9px] font-bold text-gray-400">{d.c2.split(' ').slice(1).join(' ')}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FeaturedServices() {
  const services = [
    { title: "Cardiology Excellence", img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/cardiology-2.webp" },
    { title: "Neurology Care", img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/neurology-3.webp" },
    { title: "Orthopedic Surgery", img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/orthopedics-1.webp" },
    { title: "Pediatric Care", img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/pediatrics-4.webp" },
    { title: "Eye Surgery", img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/oncology-2.webp" },
    { title: "Skin Treatment", img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/laboratory-3.webp" }
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#0d233a] mb-4">Featured Services</h2>
          <p className="text-gray-500 max-w-3xl mx-auto mb-20 text-sm md:text-base">
          Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
          consectetur velit
        </p>
          <div className="w-20 h-1 bg-[#009688] mx-auto mb-6"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 bg-white">
              <img src={s.img} className="w-full h-60 object-cover" />
              <div className="p-8">
                <h3 className="text-xl font-bold text-[#0d233a] mb-4">{s.title}</h3>
                <p className="text-gray-500 text-sm mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>
                <a href="#" className="text-[#009688] font-bold text-sm">Learn More →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AllDepartmentsCTA() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto bg-gray-50 rounded-2xl p-12 text-center">
        <h2 className="text-3xl font-bold text-[#0d233a] mb-4">Explore All Our Medical Departments</h2>
        <Link to="/departments" className="bg-[#009688] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#00796b]">View All Departments</Link>
      </div>
    </section>
  );
}

function FindDoctor() {
  return (
    <section className="bg-[#f5f5f5] py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-5xl font-bold text-[#0d233a] mb-4">
          Find A Doctor
        </h2>

        <div className="flex justify-center items-center gap-2 mb-8">
          <div className="w-10 h-[1px] bg-gray-300"></div>
          <div className="w-12 h-[3px] bg-[#00a6b2] rounded-full"></div>
          <div className="w-10 h-[1px] bg-gray-300"></div>
        </div>

        <p className="text-gray-500 max-w-3xl mx-auto mb-20 text-sm md:text-base">
          Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
          consectetur velit
        </p>

        <h3 className="text-3xl md:text-5xl font-bold text-[#0d233a] mb-5">
          Discover Your Ideal Medical Specialist
        </h3>

        <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-8 mb-14">
          Connect with our network of certified healthcare professionals
          across all medical disciplines
        </p>

        <div className="bg-white rounded-[28px] border border-gray-200 shadow-sm p-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 items-end">

            <div>
              <label className="block text-left font-semibold text-sm text-[#0d233a] mb-3">
                Practitioner Name
              </label>

              <div className="border border-gray-300 rounded-2xl px-5 py-4 flex items-center gap-3">
                <FaSearch className="text-gray-400 text-lg" />

                <input
                  type="text"
                  placeholder="Search by name..."
                  className="w-full outline-none text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-left font-semibold text-sm text-[#0d233a] mb-3">
                Medical Specialty
              </label>

              <div className="border border-gray-300 rounded-2xl px-5 py-4">
                <select className="w-full outline-none bg-transparent text-gray-600">
                  <option>Select specialty</option>
                  <option>Cardiology</option>
                  <option>Neurology</option>
                  <option>Dermatology</option>
                  <option>Pediatrics</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-left font-semibold text-sm text-[#0d233a] mb-3">
                Location
              </label>

              <div className="border border-gray-300 rounded-2xl px-5 py-4 flex items-center gap-3">
                <FaMapMarkerAlt className="text-gray-400 text-lg" />

                <input
                  type="text"
                  placeholder="All locations"
                  className="w-full outline-none text-gray-500"
                />
              </div>
            </div>

            <button className="bg-[#00a6b2] hover:bg-[#008b96] transition text-white w-16 h-16 rounded-2xl flex justify-center items-center text-2xl">
              →
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}
function DoctorsSection() {
  const doctors = [
    {
      name: "Dr. Jennifer Morgan",
      role: "Senior Cardiologist",
      exp: "18 years",
      rating: "4.9",
      patients: "142 patients",
      img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-1.webp",
      btn: "Consult",
    },
    {
      name: "Dr. Robert Kim",
      role: "Neurosurgeon",
      exp: "24 years",
      rating: "4.8",
      patients: "98 patients",
      img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-3.webp",
      btn: "Schedule",
    },
    {
      name: "Dr. Sarah Thompson",
      role: "Pediatric Specialist",
      exp: "12 years",
      rating: "5.0",
      patients: "156 patients",
      img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-5.webp",
      btn: "Book Now",
    },
    {
      name: "Dr. Michael Rivera",
      role: "Orthopedic Surgeon",
      exp: "20 years",
      rating: "4.7",
      patients: "134 patients",
      img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-7.webp",
      btn: "Request",
    },
    {
      name: "Dr. Lisa Garcia",
      role: "Dermatologist",
      exp: "15 years",
      rating: "4.6",
      patients: "89 patients",
      img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-9.webp",
      btn: "Consult",
    },
    {
      name: "Dr. Daniel Wong",
      role: "Oncology Expert",
      exp: "21 years",
      rating: "4.9",
      patients: "211 patients",
      img: "https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-12.webp",
      btn: "Appointment",
    },
  ];

  return (
    <section className="bg-[#f5f5f5] px-6 py-16">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-white border rounded-[25px] p-7 hover:shadow-lg transition"
            >
              <div className="flex gap-4 items-start">
                <img
                  src={doctor.img}
                  alt={doctor.name}
                  className="w-16 h-16 rounded-2xl object-cover"
                />

                <div>
                  <h3 className="font-bold text-2xl text-[#0d233a]">
                    {doctor.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {doctor.role}
                  </p>

                  <div className="flex gap-3 mt-3 items-center">
                    <span className="bg-cyan-100 text-cyan-700 text-xs px-3 py-1 rounded-full font-semibold">
                      MD
                    </span>

                    <span className="text-gray-500 text-sm">
                      {doctor.exp}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-5">
                <span className="text-yellow-400 text-lg">
                  ★★★★★
                </span>

                <span className="font-bold">
                  {doctor.rating}
                </span>

                <span className="text-gray-400 text-sm">
                  ({doctor.patients})
                </span>
              </div>

              <div className="flex gap-3 mt-6">
                <button className="flex-1 border rounded-xl py-3 font-semibold hover:bg-gray-100 transition">
                  Profile
                </button>

                <button className="flex-1 bg-[#0ea5b1] text-white rounded-xl py-3 font-semibold hover:bg-[#0c8b96] transition">
                  {doctor.btn}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button className="border border-cyan-500 text-cyan-600 px-8 py-4 rounded-2xl font-semibold hover:bg-cyan-50 transition">
            Browse Complete Directory →
          </button>
        </div>
      </div>
    </section>
  );
}


export  function HeeroSection() {
  return (
    <section className="bg-white py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* الجزء العلوي: النصوص والصورة */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-extrabold text-[#0d233a] leading-tight">
              Exceptional Care for Your Health Journey
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed">
              Discover comprehensive healthcare services delivered with compassion and expertise. Our dedicated team is committed to providing personalized medical care that puts you first.
            </p>
            <div className="flex gap-4 items-center">
              <button className="bg-[#009688] text-white px-8 py-4 rounded-lg font-bold hover:bg-[#00796b] transition">
                Schedule Consultation
              </button>
              <a href="#" className="text-[#009688] font-bold flex items-center gap-2">
                Explore Services →
              </a>
            </div>
          </div>
          
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/showcase-2.webp" 
              alt="Hospital Building" 
              className="w-full h-[400px] object-cover"
            />
          </div>
        </div>

        {/* الجزء السفلي: الإحصائيات */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-gray-100">
          {[
            { number: "25+", label: "Years Experience" },
            { number: "15K+", label: "Happy Patients" },
            { number: "50+", label: "Medical Experts" },
            { number: "24/7", label: "Emergency Care" },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <h3 className="text-4xl font-bold text-[#009688] mb-2">{item.number}</h3>
              <p className="text-gray-600 font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ServicesGrid() {
  const services = [
    { icon: <FaHeartbeat />, title: "Cardiology Excellence", desc: "Advanced cardiac care with state-of-the-art diagnostic equipment and experienced cardiologists dedicated to heart health." },
    { icon: <FaBrain />, title: "Neurology Center", desc: "Comprehensive neurological services including diagnosis and treatment of brain, spine, and nervous system conditions." },
    { icon: <FaShieldAlt />, title: "Preventive Care", desc: "Proactive health screenings and wellness programs designed to prevent illness and maintain optimal health." }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <div key={i} className="text-center p-8 border border-gray-100 rounded-3xl hover:shadow-xl transition-shadow">
            <div className="text-[#009688] bg-teal-50 w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">
              {s.icon}
            </div>
            <h3 className="text-xl font-bold text-[#0d233a] mb-4">{s.title}</h3>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">{s.desc}</p>
            <a href="#" className="text-[#009688] font-bold text-sm">Learn More</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EmergencyBar() {
  return (
    <section className="px-6 py-10 bg-white">
      <div className="max-w-7xl mx-auto bg-[#009688] rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-white">
        <div className="flex items-center gap-6">
          <div className="bg-white/20 p-4 rounded-full text-3xl"><FaPhoneAlt /></div>
          <div>
            <h3 className="text-2xl font-bold">Need Immediate Assistance?</h3>
            <p className="opacity-90">Our medical team is available around the clock.</p>
          </div>
        </div>
        <button className="bg-white text-[#009688] px-8 py-4 rounded-xl font-bold flex items-center gap-2">
          <FaPhoneAlt /> (555) 123-4567
        </button>
      </div>
    </section>
  );
}

// --- المكون الرئيسي (Home) ---
export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* الـ Main اللي طلبتها */}
     
      {/* باقي السيكشنز */}
      
      <AboutBrief />
      <AboutDetails />
      <FeaturedDepartments />
      <Services />
      <AllDepartmentsCTA />
      <FeaturedServices />
      <FindDoctor />
      <DoctorsSection />
      <HeeroSection/>
      <ServicesGrid />
      <EmergencyBar />
    </div>
  );
}