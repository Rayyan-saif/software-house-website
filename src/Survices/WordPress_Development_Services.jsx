import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import WordPressImg from '../assets/website_Recuirment/WordPress.jpg';

const WordPress_Development_Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="py-28 px-6 md:px-20 bg-gradient-to-b from-white to-blue-100">

      {/* HEADING */}
      <div className="text-center mb-20" data-aos="fade-down">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-blue-900 font-inter">
          🌐 WordPress Development Services
        </h2>
        <p className="mt-4 text-gray-700 text-base md:text-lg font-roboto max-w-3xl mx-auto">
          Professional, flexible & scalable WordPress solutions tailored to your business goals.
        </p>
      </div>

      {/* MAIN SECTION */}
      <div className="relative bg-white rounded-3xl shadow-2xl p-6 md:p-12" data-aos="fade-up">
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          
          {/* Image Box */}
          <div className="col-span-1">
            <img
              src={WordPressImg}
              alt="WordPress Development"
              className="rounded-xl shadow-lg w-full h-auto object-cover"
            />
          </div>

          {/* What We Offer */}
          <div className="col-span-1 lg:pl-6">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">🛠️ What We Offer</h3>
            <ul className="list-disc list-inside text-gray-800 space-y-2 text-base font-poppins">
              <li>Custom WordPress Website Development</li>
              <li>Theme Customization & Development</li>
              <li>WooCommerce Store Setup</li>
              <li>Speed Optimization & Security</li>
              <li>SEO-Friendly Structure</li>
              <li>Maintenance & Support</li>
            </ul>
          </div>

          {/* Why Work With Us */}
          <div className="col-span-1 lg:pl-6">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">🚀 Why Work With Us?</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 text-base font-poppins">
              <li>100% Mobile Responsive Design</li>
              <li>Drag & Drop Page Builders</li>
              <li>Flexible CMS for Easy Management</li>
              <li>Custom Plugins & Functionality</li>
              <li>Real-Time Project Reporting</li>
              <li>Secure & Scalable Hosting Options</li>
              <li>Affordable Pricing Plans</li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-16 text-center" data-aos="zoom-in-up">
        <a
          href="/Contact"
          className="inline-block bg-blue-700 text-white font-semibold text-lg px-10 py-4 rounded-full shadow-lg hover:bg-blue-800 transition duration-300"
        >
          💬 Get Free Consultation
        </a>
      </div>
    </section>
  );
};

export default WordPress_Development_Services;
