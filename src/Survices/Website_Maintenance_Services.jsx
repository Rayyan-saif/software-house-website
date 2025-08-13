import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Web_Maintain from '../assets/website_Recuirment/web-maintan.jpg';

const Website_Maintenance_Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="py-24 px-6 md:px-20 bg-gradient-to-b from-white to-blue-50">
      
      {/* Heading */}
      <div className="text-center mb-16" data-aos="fade-down">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-blue-900 font-inter">
          🛡️ Website Maintenance Services
        </h2>
        <p className="mt-4 text-gray-600 text-base md:text-lg font-roboto max-w-2xl mx-auto">
          Keep your website secure, up-to-date, and running smoothly so you can focus on growing your business.
        </p>
      </div>

      {/* Image Top */}
      <div className="w-full max-w-5xl mx-auto mb-16" data-aos="fade-up">
        <img
          src={Web_Maintain}
          alt="Website Maintenance"
          className="rounded-3xl shadow-xl w-full object-cover"
        />
      </div>

      {/* Cards Section */}
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto" data-aos="fade-up">

        {/* Our Services */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-blue-100">
          <h3 className="text-2xl font-bold text-blue-800 mb-4">🧰 Our Services Include:</h3>
          <ul className="list-disc list-inside text-gray-800 space-y-3 text-base">
            <li>Regular Website Backups</li>
            <li>Core, Theme & Plugin Updates</li>
            <li>Security Monitoring & Fixes</li>
            <li>Broken Link & 404 Error Fixing</li>
            <li>Performance Optimization</li>
            <li>Content Updates & Bug Fixes</li>
          </ul>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-blue-100">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">🚀 Why Choose Our Maintenance?</h3>
          <ul className="list-disc list-inside text-gray-800 space-y-3 text-base">
            <li>24/7 Uptime Monitoring</li>
            <li>Fast Issue Resolution</li>
            <li>Monthly Reports</li>
            <li>Zero Downtime Practices</li>
            <li>Priority Support</li>
            <li>Proactive Security Measures</li>
            <li>Analytics & SEO Checkups</li>
            <li>Custom Maintenance Plans</li>
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 text-center" data-aos="zoom-in-up">
        <a
          href="/Contact"
          className="inline-block bg-blue-700 text-white font-semibold text-lg px-10 py-4 rounded-full shadow-md hover:bg-blue-800 transition"
        >
          💬 Get Free Consultation
        </a>
      </div>
    </section>
  );
};

export default Website_Maintenance_Services;
