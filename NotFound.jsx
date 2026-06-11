import React from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle, FaHome, FaQuestionCircle, FaArrowRight } from 'react-icons/fa';

// أضف هنا سطر الـ import بتاع الهيدر بتاعك زي ما هو موجود في باقي الصفحات
// import Header from '../components/Header'; 

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      
    
      <section className="bg-gray-50 py-4 px-6 border-b">
        <div className="max-w-7xl mx-auto text-sm">
          <Link to="/" className="text-[#009688] hover:underline">Home</Link>
          <span className="text-gray-400 mx-2">/</span>
          <span className="text-gray-600">404</span>
        </div>
      </section>

     
      <main className="flex-grow flex items-center justify-center p-6 bg-white">
        <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center">
          
          <div className="flex justify-center">
            <FaExclamationTriangle className="text-[200px] text-[#009688] opacity-80" />
          </div>

          <div>
            <h1 className="text-8xl font-bold text-[#0d233a] mb-2">404</h1>
            <h2 className="text-3xl font-bold text-[#0d233a] mb-4">Page Not Found</h2>
            <p className="text-gray-600 mb-8">
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>

            <div className="flex gap-4 mb-8">
              <Link to="/" className="flex items-center gap-2 bg-[#009688] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#00796b] transition">
                <FaHome /> Back to Home
              </Link>
              <Link to="/contact" className="flex items-center gap-2 border border-[#009688] text-[#009688] px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">
                <FaQuestionCircle /> Help Center
              </Link>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-[#0d233a] mb-4">You might want to:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-[#009688] cursor-pointer hover:underline">
                  <FaArrowRight /> Check our sitemap
                </li>
                <li className="flex items-center gap-2 text-[#009688] cursor-pointer hover:underline">
                  <FaArrowRight /> Contact support
                </li>
                <li className="flex items-center gap-2 text-[#009688] cursor-pointer hover:underline" onClick={() => window.history.back()}>
                  <FaArrowRight /> Return to previous page
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}