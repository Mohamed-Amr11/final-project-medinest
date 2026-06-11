import React from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

<Link to="/contact">Contact</Link>
export default function Contact() {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-white py-20 text-center">
        <h1 className="text-4xl font-bold text-black mb-4">Contact</h1>
        <p className="text-black text-center max-w-2xl mx-auto px-4 leading-relaxed">
          Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint 
          voluptas consequatur ut a odio voluptatem. <br className="hidden md:block" /> 
          Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.
        </p>
      </div>

      <div className="bg-gray-50 py-4 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex items-center text-sm">
          <Link to="/contact" className="text-[#009688] hover:underline">Home</Link>
          <span className="text-gray-400 mx-2">/</span>
          <span className="text-gray-600">Contact</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="bg-teal-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-[#009688]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Our Address</h3>
            <p className="text-gray-500">4582 Magnolia Avenue<br/>Riverside, CA 92506</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="bg-teal-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-[#009688]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Call Us</h3>
            <p className="text-gray-500">+1 (951) 684-9123<br/>+1 (951) 787-4534</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="bg-teal-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-[#009688]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Email Us</h3>
            <p className="text-gray-500">contact@example.com<br/>support@example.com</p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="w-full h-[450px] rounded-lg overflow-hidden shadow-sm border border-gray-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.748347076!2d-117.391!3d33.950!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDU3JzAwLjAiTiAxMTfCsDIzJzI3LjYiVw!5e0!3m2!1sen!2seg!4v1620000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Location Map"
            ></iframe>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Your Name" className="w-full p-4 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#009688] outline-none" />
                <input type="email" placeholder="Your Email" className="w-full p-4 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#009688] outline-none" />
              </div>
              <input type="text" placeholder="Subject" className="w-full p-4 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#009688] outline-none" />
              <textarea rows="5" placeholder="Message" className="w-full p-4 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#009688] outline-none"></textarea>
              <button type="submit" className="w-full bg-[#009688] hover:bg-[#008577] text-white py-4 rounded-md font-bold transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
        <div className="flex justify-center space-x-4">
          <a href="#" className="w-12 h-12 flex items-center justify-center rounded-full shadow-[0_0_15px_rgba(0,0,0,0.1)] text-[#009688] hover:bg-[#009688] hover:text-white transition-all duration-300"><FaTwitter size={20} /></a>
          <a href="#" className="w-12 h-12 flex items-center justify-center rounded-full shadow-[0_0_15px_rgba(0,0,0,0.1)] text-[#009688] hover:bg-[#009688] hover:text-white transition-all duration-300"><FaFacebookF size={20} /></a>
          <a href="#" className="w-12 h-12 flex items-center justify-center rounded-full shadow-[0_0_15px_rgba(0,0,0,0.1)] text-[#009688] hover:bg-[#009688] hover:text-white transition-all duration-300"><FaInstagram size={20} /></a>
          <a href="#" className="w-12 h-12 flex items-center justify-center rounded-full shadow-[0_0_15px_rgba(0,0,0,0.1)] text-[#009688] hover:bg-[#009688] hover:text-white transition-all duration-300"><FaLinkedinIn size={20} /></a>
          <a href="#" className="w-12 h-12 flex items-center justify-center rounded-full shadow-[0_0_15px_rgba(0,0,0,0.1)] text-[#009688] hover:bg-[#009688] hover:text-white transition-all duration-300"><FaYoutube size={20} /></a>
        </div>
      </div>
    </div>
  );
}