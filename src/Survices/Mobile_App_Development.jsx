
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const  Mobile_App_Development = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-gradient-to-r from-blue-50 to-white py-24 px-6 md:px-20">
      <div className="max-w-6xl mx-auto" data-aos="fade-up">
        <h1 className="text-5xl font-inter font-bold mb-3 text-center text-black">Mobile App Development Services</h1>
        <p className="text-[14px] mb-10 leading-relaxed text-gray-600 text-center">
          We specialize in crafting high-performance, scalable, and  <br/>user-friendly mobile applications
          tailored to your unique business needs. From concept <br/> to deployment,we build Android and iOS
          apps that deliver a seamless user experience and drive engagement.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-10" data-aos="fade-up">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-200">
            <h3 className="text-xl font-inter font-semibold mb-2">📱 Android & iOS Apps</h3>
            <p className="font-roboto text-[14px] text-gray-700">
              Build robust and responsive mobile applications for both Android and iOS platforms using
              modern frameworks like Flutter, React Native, and native tech stacks.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-200">
            <h3 className="text-xl font-inter font-semibold mb-2">🛠 Custom App Solutions</h3>
            <p className="font-roboto text-[14px] text-gray-700">
              Whether it’s a business, e-commerce, or social app, we develop tailored solutions based
              on your goals and users’ needs with a focus on UX/UI design and performance.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-10" data-aos="fade-up" data-aos-delay="200">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-200">
            <h3 className="text-xl font-inter font-semibold mb-2">🔒 Security & Compliance</h3>
            <p className="font-roboto text-[14px] text-gray-700">
              We prioritize app security using secure authentication, data encryption, and compliance
              with GDPR, HIPAA, and other data privacy regulations.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-200">
            <h3 className="text-xl font-inter font-semibold mb-2">⚙️ Deployment & Maintenance</h3>
            <p className="font-roboto text-[14px] text-gray-700">
              Our team ensures smooth deployment to App Store & Play Store with post-launch maintenance,
              bug fixes, and feature upgrades.
            </p>
          </div>
        </div>

        <div className="bg-blue-100 p-8 rounded-3xl shadow-inner" data-aos="zoom-in">
          <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Experienced Mobile App Developers</li>
            <li>Fast Development with Agile Methodology</li>
            <li>Stunning UI/UX Designs</li>
            <li>Cross-Platform Compatibility</li>
            <li>24/7 Support and Consultation</li>
          </ul>
        </div>
      </div>
        <div className="mt-12 text-center">
          <a
            href="/Contact"
            className="inline-block bg-blue-700 text-white text-lg font-inter px-8 py-3 rounded-full shadow-md hover:bg-blue-800 transition"
          >
            Get Free Consultation
          </a>
        </div>
    </section>
  );
};

export default Mobile_App_Development;


// import React from 'react'

// const Mobile_App_Development = () => {
//   return (
//     <div>Mobile_App_Development</div>
//   )
// }

// export default Mobile_App_Development