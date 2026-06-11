import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-[#f8fcfc] text-gray-600 text-sm border-t border-gray-100 antialiased">
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        
        {/* Column 1: Brand & Contact */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-[#0d3b4c]">MediNest</h3>
          <div className="text-gray-500 space-y-1">
            <p>A108 Adam Street</p>
            <p>New York, NY 535022</p>
          </div>
          <div className="text-gray-500 space-y-1 pt-2">
            <p><span className="font-bold text-gray-700">Phone:</span> +1 5589 55488 55</p>
            <p><span className="font-bold text-gray-700">Email:</span> info@example.com</p>
          </div>
          {/* Social Icons */}
          <div className="flex space-x-2 pt-2">
            {['X', 'F', 'I', 'L'].map((icon, idx) => (
              <span 
                key={idx} 
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-xs font-bold text-gray-500 hover:border-[#009688] hover:text-[#009688] cursor-pointer transition-colors"
              >
                {icon}
              </span>
            ))}
          </div>
        </div>

        {/* Column 2: Useful Links */}
        <div className="space-y-4">
          <h4 className="font-bold text-[#0d3b4c]">Useful Links</h4>
          <ul className="space-y-2.5 text-gray-500">
            <li><Link to="/" className="hover:text-[#009688]">Home</Link></li>
            <li><Link to="/about" className="hover:text-[#009688]">About us</Link></li>
            <li><Link to="/services" className="hover:text-[#009688]">Services</Link></li>
            <li><span className="hover:text-[#009688] cursor-pointer">Terms of service</span></li>
            <li><span className="hover:text-[#009688] cursor-pointer">Privacy policy</span></li>
          </ul>
        </div>

        {/* Column 3: Our Services */}
        <div className="space-y-4">
          <h4 className="font-bold text-[#0d3b4c]">Our Services</h4>
          <ul className="space-y-2.5 text-gray-500">
            <li className="hover:text-[#009688] cursor-pointer">Web Design</li>
            <li className="hover:text-[#009688] cursor-pointer">Web Development</li>
            <li className="hover:text-[#009688] cursor-pointer">Product Management</li>
            <li className="hover:text-[#009688] cursor-pointer">Marketing</li>
            <li className="hover:text-[#009688] cursor-pointer">Graphic Design</li>
          </ul>
        </div>

        {/* Column 4: Hic solutasetp */}
        <div className="space-y-4">
          <h4 className="font-bold text-[#0d3b4c]">Hic solutasetp</h4>
          <ul className="space-y-2.5 text-gray-500">
            <li className="hover:text-[#009688] cursor-pointer">Molestiae accusamus iure</li>
            <li className="hover:text-[#009688] cursor-pointer">Excepturi dignissimos</li>
            <li className="hover:text-[#009688] cursor-pointer">Suscipit distinctio</li>
            <li className="hover:text-[#009688] cursor-pointer">Dilecta</li>
            <li className="hover:text-[#009688] cursor-pointer">Sit quas consectetur</li>
          </ul>
        </div>

        {/* Column 5: Nobis illum */}
        <div className="space-y-4">
          <h4 className="font-bold text-[#0d3b4c]">Nobis illum</h4>
          <ul className="space-y-2.5 text-gray-500">
            <li className="hover:text-[#009688] cursor-pointer">Ipsam</li>
            <li className="hover:text-[#009688] cursor-pointer">Laudantium dolorum</li>
            <li className="hover:text-[#009688] cursor-pointer">Dinera</li>
            <li className="hover:text-[#009688] cursor-pointer">Trodelas</li>
            <li className="hover:text-[#009688] cursor-pointer">Flexo</li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="w-full border-t border-gray-100 py-6 text-center text-xs text-gray-500 space-y-1 bg-white">
        <p>© Copyright <span className="font-bold text-gray-700">MediNest</span> All Rights Reserved</p>
        <p>Designed by <span className="text-[#009688] cursor-pointer hover:underline">BootstrapMade</span></p>
      </div>

    </footer>
  );
}