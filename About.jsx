import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const departments = [
    {
      name: 'Cardiology',
      icon: (
        <svg className="w-8 h-8 text-[#00a8cc]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0zM12 5v4M9 7h6" />
        </svg>
      )
    },
    {
      name: 'Neurology',
      icon: (
        <svg className="w-8 h-8 text-[#00a8cc]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      name: 'Pediatrics',
      icon: (
        <svg className="w-8 h-8 text-[#00a8cc]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      name: 'Surgery',
      icon: (
        <svg className="w-8 h-8 text-[#00a8cc]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1" />
        </svg>
      )
    },
    {
      name: 'Oncology',
      icon: (
        <svg className="w-8 h-8 text-[#00a8cc]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      )
    },
    {
      name: 'Emergency',
      icon: (
        <svg className="w-8 h-8 text-[#00a8cc]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 112-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      )
    }
  ];

  const brands = [
    { name: 'TOMTOM', logoText: 'TOMTOM' },
    { name: 'VIATRIS', logoText: 'VIATRIS' },
    { name: 'zoetis', logoText: 'zoetis' },
    { name: 'ROHTO', logoText: 'ROHTO' },
    { name: 'DaVita.', logoText: 'DaVita.' },
    { name: 'chewy', logoText: 'chewy' }
  ];

  return (
    <div className="w-full bg-white antialiased">
      
      <section className="w-full bg-[#f8fcfc] py-12 px-6 text-center border-b border-gray-100">
        <div className="max-w-4xl mx-auto space-y-3">
          <h1 className="text-4xl font-bold text-[#0d3b4c]">About</h1>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
            Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.
          </p>
        </div>
      </section>

      <div className="w-full bg-[#f1f5f7] py-3.5 px-6">
        <div className="max-w-7xl mx-auto flex items-center space-x-2 text-sm font-medium">
          <Link to="/" className="text-[#009688] hover:underline">Home</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">About</span>
        </div>
      </div>

      <section className="w-full bg-white pt-20 pb-12 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-5">
          <h2 className="text-4xl lg:text-5xl font-semibold text-[#0d3b4c] tracking-tight">
            Excellence in Healthcare Since 1985
          </h2>
          <p className="text-gray-500 text-base md:text-lg font-normal leading-relaxed max-w-3xl mx-auto">
            We believe that exceptional medical care begins with understanding. Our dedicated team of professionals combines cutting-edge technology with compassionate, personalized treatment to ensure every patient receives the highest standard of care.
          </p>
        </div>
      </section>

      <section className="w-full bg-white py-16 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          <div className="space-y-4">
            <div className="w-full h-[280px] rounded-xl overflow-hidden bg-gray-100 shadow-sm">
              <img 
                src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/facilities-3.webp" 
                alt="Hospital room" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-[200px] rounded-xl overflow-hidden bg-gray-100 shadow-sm">
                <img 
                  src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/staff-12.webp" 
                  alt="Doctor" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-[200px] rounded-xl overflow-hidden bg-gray-100 shadow-sm">
                <img 
                  src="https://bootstrapmade.com/content/demo/MediNest/assets/img/health/consultation-4.webp" 
                  alt="Consultation" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-8 lg:pl-4">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-[#0d3b4c] leading-tight">
                Trusted Healthcare <br /> Provider
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed font-normal">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-8">
                <div className="text-4xl font-light text-[#009688] min-w-[100px] tracking-tight">22000</div>
                <div>
                  <h4 className="text-sm font-bold text-gray-800 mb-0.5">Successful Treatments</h4>
                  <p className="text-xs text-gray-400 font-medium">Completed with excellent patient outcomes</p>
                </div>
              </div>
              <div className="w-full h-[1px] bg-gray-100"></div>

              <div className="flex items-center gap-8">
                <div className="text-4xl font-light text-[#009688] min-w-[100px] tracking-tight">95%</div>
                <div>
                  <h4 className="text-sm font-bold text-gray-800 mb-0.5">Patient Satisfaction</h4>
                  <p className="text-xs text-gray-400 font-medium">Based on comprehensive feedback surveys</p>
                </div>
              </div>
              <div className="w-full h-[1px] bg-gray-100"></div>

              <div className="flex items-center gap-8">
                <div className="text-4xl font-light text-[#009688] min-w-[100px] tracking-tight">85</div>
                <div>
                  <h4 className="text-sm font-bold text-gray-800 mb-0.5">Medical Professionals</h4>
                  <p className="text-xs text-gray-400 font-medium">Specialists across various departments</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="w-full bg-white py-16 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          
          <div className="flex flex-col items-center space-y-4 p-4">
            <div className="w-16 h-16 bg-[#009688] text-white rounded-full flex items-center justify-center text-2xl shadow-sm">
              ❤️
            </div>
            <h3 className="text-xl font-bold text-[#0d3b4c]">Our Mission</h3>
            <p className="text-gray-400 text-sm leading-relaxed font-normal max-w-sm">
              To provide comprehensive, patient-centered healthcare that combines medical excellence with genuine compassion, ensuring every individual receives personalized care tailored to their unique needs.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-4 p-4">
            <div className="w-16 h-16 bg-[#009688] text-white rounded-full flex items-center justify-center text-2xl shadow-sm">
              👁️
            </div>
            <h3 className="text-xl font-bold text-[#0d3b4c]">Our Vision</h3>
            <p className="text-gray-400 text-sm leading-relaxed font-normal max-w-sm">
              To be the leading healthcare provider in our region, recognized for innovative treatments, exceptional outcomes, and our unwavering commitment to improving lives in our community.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-4 p-4">
            <div className="w-16 h-16 bg-[#009688] text-white rounded-full flex items-center justify-center text-2xl shadow-sm">
              ⭐
            </div>
            <h3 className="text-xl font-bold text-[#0d3b4c]">Our Promise</h3>
            <p className="text-gray-400 text-sm leading-relaxed font-normal max-w-sm">
              Every patient will receive the highest quality care in a comfortable, supportive environment where their health, dignity, and well-being are our top priorities.
            </p>
          </div>

        </div>
      </section>

      <section className="w-full bg-white py-16 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-[#0d3b4c]">Areas of Excellence</h2>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
              Our specialized departments work together to provide comprehensive care across multiple medical disciplines
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {departments.map((dept, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-center space-y-4 hover:shadow-md transition-shadow duration-300 min-h-[140px]"
              >
                <div className="flex items-center justify-center">
                  {dept.icon}
                </div>
                <h4 className="text-sm font-bold text-[#0d3b4c] tracking-wide">
                  {dept.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-16 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-[#0d3b4c]">Recognized Excellence</h2>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
              Our commitment to quality is validated by prestigious healthcare organizations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-center justify-center">
            {brands.map((brand, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-100 rounded-xl p-5 flex items-center justify-center min-h-[85px] shadow-sm hover:shadow-md transition-all duration-300"
              >
                <span className="text-gray-400 font-extrabold tracking-wider text-base md:text-lg select-none opacity-80 uppercase font-mono">
                  {brand.logoText}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}