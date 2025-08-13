import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import E_commerce from '../assets/website_Recuirment/E-Commerce1.jpeg';

const ECommerce_Solutions = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="relative px-6 md:px-20 py-28 bg-white">
      
      {/* SECTION HEADER */}
      <div className="text-center mb-24" data-aos="fade-down">
        <h2 className="text-4xl sm:text-5xl font-extrabold font-inter text-blue-900">
          E-Commerce Solutions
        </h2>
        <p className="mt-4 text-gray-600 text-base md:text-lg font-roboto max-w-2xl mx-auto">
          Build scalable, fast, and secure online stores that drive conversions and maximize profits.
        </p>
      </div>

      {/* BACKGROUND + CONTENT */}
      <div className="relative bg-blue-50 rounded-3xl p-8 md:p-14 shadow-2xl overflow-hidden">
        {/* Background Image */}
        <img
          src={E_commerce}
          alt="Ecommerce"
          className="absolute top-0 left-0 w-full h-full object-cover opacity-20 z-0"
        />

        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          {/* Features Left */}
          <div data-aos="fade-right">
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-800 mb-4">🔧 Features We Deliver</h3>
              <ul className="list-disc list-inside text-gray-800 space-y-2 text-base font-poppins">
                <li>Custom E-Commerce Store Development</li>
                <li>Mobile-Responsive Design</li>
                <li>Product Catalog & Filters</li>
                <li>Payment Gateway Integration</li>
                <li>Shipping & Inventory Modules</li>
                <li>Order Management System</li>
              </ul>
            </div>
          </div>

          {/* Why Choose Us Right */}
          <div data-aos="fade-left">
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-blue-100">
              <h3 className="text-2xl font-semibold text-blue-900 mb-4">📈 Why Choose Us?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 text-base font-poppins">
                <ul className="list-disc list-inside space-y-2">
                  <li>SEO-Optimized Product Pages</li>
                  <li>Advanced Security & Encryption</li>
                  <li>Live Chat & Support Integration</li>
                  <li>Multivendor Capabilities</li>
                </ul>
                <ul className="list-disc list-inside space-y-2">
                  <li>Real-Time Admin Dashboard</li>
                  <li>Upsell & Marketing Features</li>
                  <li>Lightning Fast Load Speed</li>
                  <li>Fully Scalable Architecture</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-16" data-aos="zoom-in-up">
        <a
          href="/Contact"
          className="inline-block bg-blue-700 text-white font-roboto text-lg px-10 py-4 rounded-full shadow-lg hover:bg-blue-800 transition duration-300"
        >
          🛍️ Get Free Consultation
        </a>
      </div>
    </section>
  );
};

export default ECommerce_Solutions;

