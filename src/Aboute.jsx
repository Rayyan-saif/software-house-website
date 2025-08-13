// About.jsx
import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import About_img from './assets/website_Recuirment/Aboute.jpg'
import About_img2 from './assets/website_Recuirment/Aboute_Image2.png'

const About = () => {
  useEffect(() => {
     AOS.init({ duration: 800, once: true })
}, [])

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-100 py-28 overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="container mx-auto px-8 space-y-32 relative z-10">

        {/* --- First Row --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-1">
          {/* Text Side */}
          <div data-aos="fade-right" className="p-8 rounded-2xlhover:shadow-2xl transition duration-500">
            <h2 className="text-5xl font-extrabold text-blue-700 mb-6 leading-tight">
              Who We Are
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              We are a passionate team of developers, designers, and marketers
              delivering top-notch digital solutions. Our focus is on
              <span className="font-semibold text-blue-600"> innovation, quality, and client success</span>.
              We believe in transforming ideas into scalable and efficient products.
            </p>

            {/* Stats */}
            <div className="flex gap-8 mb-8">
              <div>
                <h3 className="text-4xl font-bold text-blue-600">5+</h3>
                <p className="text-gray-600">Years Experience</p>
              </div>
              <div>
                <h3 className="text-4xl font-bold text-blue-600">183+</h3>
                <p className="text-gray-600">Projects Delivered</p>
              </div>
            </div>

            <button className="bg-gradient-to-r from-blue-300 to-blue-500 hover:scale-105 text-white px-8 py-4 rounded-xl shadow-lg text-lg font-semibold transition duration-300">
              Learn More
            </button>
          </div>

          {/* Image Side */}
          <div data-aos="fade-left" className="w-[48vw] flex justify-center">
            <img
              src={About_img}
              alt="About Us"
              className="w-[50vw] rounded-1xl hover:scale-105 transition duration-500"
            />
          </div>
        </div>

        {/* --- Second Row --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-20">
          {/* Image Side */}
          <div data-aos="fade-right" className="flex justify-center">
            <img
              src={About_img2}
              alt="Our Mission"
              className="w-full max-w-lg rounded-2xl hover:scale-105 transition duration-500"
            />
          </div>

          {/* Text Side */}
          <div data-aos="fade-left" className="p-8 transition duration-500">
            <h2 className="text-5xl font-extrabold text-blue-700 mb-6 leading-tight">
              Our Mission
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              Our mission is to turn ideas into impactful solutions. Whether you
              need a mobile app, a web platform, or complete digital transformation,
              <span className="font-semibold text-blue-600"> we deliver excellence every step of the way</span>.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-3">
                ✅ High-Quality Code
              </li>
              <li className="flex items-center gap-3">
                ✅ 24/7 Client Support
              </li>
              <li className="flex items-center gap-3">
                ✅ Latest Tech Stack
              </li>
            </ul>

            <button className="mt-8 bg-gradient-to-r from-blue-400 to-blue-500 hover:scale-105 text-white px-8 py-4 rounded-xl shadow-lg text-lg font-semibold transition duration-300">
              Get in Touch
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;


// import React, { useEffect } from 'react'
// import AOS from 'aos'
// import 'aos/dist/aos.css'
// 
// import Testimonial from './pages/Home/Testimonial/Testimonial'

// const Aboute = () => {
//   useEffect(() => {
//     AOS.init({ duration: 800, once: true })
//   }, [])

//   return (
//       <section className="bg-gradient-to-tl from-blue-500  to-white py-24 px-6 md:px-20" id="about">
//       {/* Decorative BG */}
//       <div className="absolute inset-0 bg-pattern opacity-10 pointer-events-none"></div>

//       <div className="max-w-7xl mx-auto grid items-center w-[90vw]">
        
//         {/* LEFT IMAGE */}
//         <div data-aos="fade-left" className='lg:w-[80vw] lg:h-[40vh]'>
//           <img
//             src={About_img}
//             alt="Team Working"
//             className="rounded-2xl hover:scale-105 transition duration-500 ml-64 
//             "
//           />
//         </div>
        
//         {/* RIGHT TEXT CONTENT */}
//       <div data-aos="fade-right" className="text-center pt-10 lg:w-[90vw]">
//         <h2 className="text-4xl pb-3 md:text-5xl font-bold text-black-900 text-center
//         leading-tight font-inter">
//           Building Brands That Inspire
//         </h2>

//         <p className="text-lg py-2 text-gray-900 font-inter leading-relaxed">
//           <strong className='text-blue-900'>VirtuNest Solutions</strong> is a full-service digital powerhouse focused on innovation, design, and strategy. We craft elegant websites,<br /> build memorable brands, and deliver data-driven digital marketing campaigns that produce real business results.
//         </p>

//         <p className="text-lg py-2 text-gray-800 font-inter leading-relaxed">
//           Backed by a passionate team of designers, developers, marketers, and strategists, we dive deep into every client's <br /> vision to strategize, design, and execute projects with unmatched precision and creativity.
//         </p>

//         <p className="text-lg py-2 text-gray-700 font-inter leading-relaxed">
//           We believe in the power of design thinking, future-ready technology, and result-oriented execution. Whether <br /> you're launching a startup or scaling an enterprise, our tailored solutions evolve with your business.
//         </p>

//         <p className="text-lg text-gray-900 font-roboto leading-relaxed">
//           At VirtuNest, <span className="text-blue-800 font-semibold">your vision becomes our mission</span> and <span className="text-blue-800 font-semibold">your success, our top priority.</span>
//         </p>

//         {/* Stats Grid */}
//         <div className="lg:w-[70vw] grid grid-cols-2 gap-6 py-10 lg:pl-64">
//           <div className="bg-white rounded-lg shadow-md p-6 text-center border-t-4 border-blue-700">
//             <h3 className="text-3xl font-bold text-blue-700 font-inter">7+ Years</h3>
//             <p className="text-gray-600 mt-1 text-md">Experience</p>
//           </div>
//           <div className="bg-white rounded-lg shadow-md p-6 text-center border-t-4 border-blue-700">
//             <h3 className="text-3xl font-bold text-blue-700 font-inter">100+ Projects</h3>
//             <p className="text-gray-600 mt-1 text-md">Delivered</p>
//           </div>
//           <div className="bg-white rounded-lg shadow-md p-6 text-center border-t-4 border-blue-700">
//             <h3 className="text-3xl font-bold text-blue-700 font-inter">30+ Clients</h3>
//             <p className="text-gray-600 mt-1 text-md">Served Globally</p>
//           </div>
//           <div className="bg-white rounded-lg shadow-md p-6 text-center border-t-4 border-blue-700">
//             <h3 className="text-3xl font-bold text-blue-700 font-inter">95%</h3>
//             <p className="text-gray-600 mt-1 text-md">Client Retention</p>
//           </div>
//         </div>

       

//         <div className="lg:w-[75vw] grid grid-cols-1 md:grid-cols-2 gap-6 lg:pl-32">
//         <div className="flex items-start gap-4">
//           <svg className="w-8 h-8 text-black-800" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//             <path d="M5 13l4 4L19 7" />
//           </svg>
//           <div>
//             <h4 className="text-lg font-bold text-black-800">Client-Centric Approach</h4>
//             <p className="text-gray-800">We listen, understand, and deliver exactly what your business needs.</p>
//           </div>
//         </div>

//   <div className="flex items-start gap-4">
//     <svg className="w-8 h-8 text-black-800" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M12 8v4l3 3" />
//     </svg>
//     <div>
//       <h4 className="text-lg font-bold text-black-800">On-Time Delivery</h4>
//       <p className="text-gray-800">We deliver projects fast without compromising quality.</p>
//     </div>
//   </div>
//         </div>

//         <button className="mt-10 px-6 py-3 bg-blue-800 text-white rounded-md hover:bg-blue-700 transition duration-300">
//           <a href="./Home">Learn More About Us</a>
//         </button>

//       </div>
//       </div>
//     <Testimonial/>  
//     </section>
//   )
// }

// export default Aboute










// const Aboute = () => {
//   return (
//     <div
//     style={{height: "calc(100vh)"}} 
//     className='relative w-full bg-blue-100 text-center items-center pt-48 bg-cover'>
//     Aboute
    
//     </div>
//   )
// }

// export default Aboute