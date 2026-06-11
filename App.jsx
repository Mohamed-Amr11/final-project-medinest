import React from 'react';
// 1. لازم تستورد BrowserRouter وتديله اسم Router
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Services from './pages/Services'; 
import Home from './pages/Home';
import About from './pages/About';
import Departments from './pages/Departments';
import Navbar from './components/Navbar';
import Doctors from './pages/Doctors';
import Footer from './components/Footer';
import Contact from './pages/Contact';
import Appointment from './pages/Appointment';
import DepartmentDetails from './pages/DepartmentDetails';
import Gallery from './pages/Gallery';
import NotFound from './pages/NotFound';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import ServiceDetails from './pages/ServiceDetails';
import FAQPage from './pages/FAQPage';
import TestimonialsPage from './pages/TestimonialsPage';
export default function App() {
  return (
    // 2. لازم تغلف كل المكونات اللي بتستخدم الـ Router بـ <Router>
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
             <Route path="/Contact" element={<Contact />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/services" element={<Services />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/department-details" element={<DepartmentDetails />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/privacy" element={<PrivacyPage />} /> {/* الربط هنا */}
            <Route path="/service-details" element={<ServiceDetails />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}