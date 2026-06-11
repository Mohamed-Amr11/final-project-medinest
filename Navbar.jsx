import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-full bg-white border-b border-gray-100 py-4 px-6 sticky top-0 z-50 shadow-sm antialiased">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold flex items-center tracking-tight">
          <span className="text-[#0d3b4c]">Medi</span>
          <span className="text-[#009688]">Nest</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center space-x-6 text-[15px] font-medium text-gray-600">

          <Link to="/" className={`transition-colors ${isActive('/') ? 'text-[#009688] font-semibold' : 'hover:text-[#009688]'}`}>
            Home
          </Link>

          <Link to="/about" className={`transition-colors ${isActive('/about') ? 'text-[#009688] font-semibold' : 'hover:text-[#009688]'}`}>
            About
          </Link>

          <Link to="/departments" className={`transition-colors ${isActive('/departments') ? 'text-[#009688] font-semibold' : 'hover:text-[#009688]'}`}>
            Departments
          </Link>

          <Link to="/services" className={`transition-colors ${isActive('/services') ? 'text-[#009688] font-semibold' : 'hover:text-[#009688]'}`}>
            Services
          </Link>

          <Link to="/doctors" className={`transition-colors ${isActive('/doctors') ? 'text-[#009688] font-semibold' : 'hover:text-[#009688]'}`}>
            Doctors
          </Link>

          {/* More Pages Dropdown */}
          <div className="relative group">
            <button className="flex items-center space-x-1 hover:text-[#009688] transition-colors cursor-pointer">
              <span>More Pages</span>
              <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl border border-gray-100 rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <Link to="/department-details" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#009688]">Department Details</Link>
              <Link to="/service-details" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#009688]">Service Details</Link>
              <Link to="/appointment" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#009688]">Appointment</Link>
              <Link to="/testimonials" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#009688]">Testimonials</Link>
              <Link to="/faq" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#009688]">Frequently Asked Questions</Link>
              <Link to="/gallery" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#009688]">Gallery</Link>
              <Link to="/terms" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#009688]">Terms</Link>
              <Link to="/privacy" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#009688]">Privacy</Link>
              <Link to="/404" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#009688]">404</Link>
            </div>
          </div>

          {/* Dropdown */}
          <div className="relative group">
            <span className="cursor-pointer hover:text-[#009688] flex items-center">
              Dropdown ▾
            </span>

            <div className="absolute left-0 pt-4 hidden group-hover:block z-50">
              <div className="bg-white shadow-xl rounded-lg w-48 py-2 border border-gray-100">

                <Link to="#" className="block px-4 py-2 hover:bg-gray-50">
                  Dropdown 1
                </Link>

                <div className="relative group/sub">
                  <div className="block px-4 py-2 hover:bg-gray-50 flex justify-between items-center cursor-pointer">
                    Deep Dropdown ▾
                  </div>

                  <div className="absolute left-full top-0 hidden group-hover/sub:block">
                    <div className="bg-white shadow-xl rounded-lg w-48 py-2 border border-gray-100 ml-1">
                      <Link to="#" className="block px-4 py-2 hover:bg-gray-50">Deep Dropdown 1</Link>
                      <Link to="#" className="block px-4 py-2 hover:bg-gray-50">Deep Dropdown 2</Link>
                      <Link to="#" className="block px-4 py-2 hover:bg-gray-50">Deep Dropdown 3</Link>
                      <Link to="#" className="block px-4 py-2 hover:bg-gray-50">Deep Dropdown 4</Link>
                      <Link to="#" className="block px-4 py-2 hover:bg-gray-50">Deep Dropdown 5</Link>
                    </div>
                  </div>
                </div>

                <Link to="#" className="block px-4 py-2 hover:bg-gray-50">
                  Dropdown 2
                </Link>
                <Link to="#" className="block px-4 py-2 hover:bg-gray-50">
                  Dropdown 3
                </Link>
                <Link to="#" className="block px-4 py-2 hover:bg-gray-50">
                  Dropdown 4
                </Link>
                <Link to="#" className="block px-4 py-2 hover:bg-gray-50">
                  Dropdown 5
                </Link>

              </div>
            </div>
          </div>

          <Link to="/contact" className="hover:text-[#009688] transition-colors">
            Contact
          </Link>

        </div>

        {/* Appointment Button */}
        <div>
          <Link
            to="/appointment"
            className="bg-[#009688] hover:bg-[#00796b] text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 shadow-lg"
          >
            Appointment
          </Link>
        </div>

      </div>
    </nav>
  );
}