import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Digital from '../assets/website_Recuirment/digital-marketing.jpg'

const Digital_Marketing = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="relative px-6 md:px-20 py-28 bg-gradient-to-br from-blue-50 via-white to-blue-100">
      
      {/* Top Heading */}
      <div className="mb-24 relative z-10 text-center" data-aos="fade-down">
        <h2 className="text-5xl md:text-6xl font-extrabold font-inter text-blue-900">
          Digital Marketing <br className="hidden md:block" /> Services
        </h2>
        <p className="mt-5 text-gray-600 text-base md:text-lg font-roboto max-w-2xl mx-auto">
          Amplify your brand’s voice, generate leads, and convert clicks into customers with our advanced digital marketing strategies.
        </p>
      </div>

      {/* Main Content Area */}
      <div className="relative flex flex-col lg:flex-row justify-between items-center gap-16">
        
        {/* IMAGE CARD */}
        <div className="w-full lg:w-[50%] relative" data-aos="fade-right">
          <div className="rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
            <img src={Digital} alt="Digital Marketing" className="object-cover w-full h-full" />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="w-full lg:w-[50%] space-y-8" data-aos="fade-left">
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-blue-100">
            <h3 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">💼 What We Offer</h3>
            <ul className="list-disc list-inside text-gray-700 text-base space-y-2 font-poppins">
              <li>Social Media Marketing (SMM)</li>
              <li>Google & Meta Ads (PPC)</li>
              <li>Lead Generation Campaigns</li>
              <li>Email & WhatsApp Marketing</li>
              <li>Content Creation & Strategy</li>
            </ul>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-blue-200">
            <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">🎯 Our Strategy</h3>
            <div className="grid md:grid-cols-2 gap-4 text-gray-700 text-base font-poppins">
              <ul className="list-disc list-inside space-y-2">
                <li>Target Audience Research</li>
                <li>Engaging Visual Content</li>
                <li>Analytics & Tracking</li>
                <li>Conversion Optimization</li>
              </ul>
              <ul className="list-disc list-inside space-y-2">
                <li>Re-marketing Campaigns</li>
                <li>Custom Planning</li>
                <li>Platform Optimization</li>
                <li>Monthly Reports</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA BUTTON */}
      <div className="text-center mt-20" data-aos="zoom-in-up">
        <a
          href="/Contact"
          className="inline-block bg-blue-700 text-white font-roboto text-lg px-10 py-4 rounded-full shadow-lg hover:bg-blue-800 transition duration-300">
          Get Free Consultation
        </a>
      </div>
    </section>
  )
}

export default Digital_Marketing;
