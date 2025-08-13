import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import figma from '../assets/website_Recuirment/UI-UX-Services.png';

const Figma = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const features = [
    { title: 'User-Centric Design', desc: 'Crafting experiences with user behavior at the core.' },
    { title: 'Wireframes & Prototypes', desc: 'Low & high fidelity designs to visualize real UX flow.' },
    { title: 'Mobile First Approach', desc: 'Fully responsive designs for all screen sizes.' },
    { title: 'Micro-Interactions', desc: 'Smooth transitions, hovers, and feedback-based designs.' },
    { title: 'Usability Testing', desc: 'Iterative improvement through real user feedback.' },
    { title: 'Design Systems', desc: 'Reusable components and scalable UI libraries.' },
  ];

  return (
    <section className="bg-gradient-to-b from-white to-blue-300 py-24 px-6 md:px-20">
      {/* Heading */}
      <div className="text-center mb-14" data-aos="fade-down">
        <h1 className="text-5xl font-extrabold text-blue-900 font-inter">🎨 UI/UX Design Services</h1>
        <p className="mt-4 text-gray-600 text-lg font-roboto max-w-2xl mx-auto">
          Elevate user experiences with intuitive and visually stunning designs.
        </p>
      </div>

      {/* Image Center */}
      <div className="flex justify-center mb-16" data-aos="zoom-in-up">
        <img
          src={figma}
          alt="UI/UX Design"
          className="w-full max-w-2xl rounded-3xl shadow-xl"
        />
      </div>

      {/* Feature Cards Timeline Style */}
      <div className="relative max-w-6xl mx-auto">
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-200 h-full rounded-full hidden md:block" />

        <div className="grid gap-12">
          {features.map((item, index) => (
            <div
              key={index}
              className={`md:w-1/2 p-4 bg-white border border-blue-100 shadow-xl rounded-xl relative z-10 
              ${index % 2 === 0 ? 'ml-auto text-left' : 'mr-auto text-left'}`}
              data-aos={index % 2 === 0 ? 'fade-left' : 'fade-right'}
            >
              <h3 className="text-xl font-semibold text-blue-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-base">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mt-24" data-aos="fade-up">
        <h3 className="text-3xl font-bold text-blue-900 mb-4">Let’s Design Your Vision into Reality</h3>
        <p className="text-gray-700 mb-6 text-lg">Ready to craft engaging interfaces your users will love?</p>
        <a
          href="/Contact"
          className="bg-blue-700 text-white px-8 py-3 rounded-full hover:bg-blue-800 transition-all font-semibold shadow-md"
        >
          🚀 Get Started Now
        </a>
      </div>
    </section>
  );
};

export default Figma;



// import React from 'react'

// const Figma = () => {
//   return (
//     <div>Figma</div>
//   )
// }

// export default Figma