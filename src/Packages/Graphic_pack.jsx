import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaCheckCircle } from 'react-icons/fa';


const Graphic_pack = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const packages = [
    {
      title: "BASIC LOGO PACKAGE",
      price: "$25",
      featuresOne: [
        "3 ORIGINAL LOGO CONCEPTS",
        "3 DEDICATED LOGO DESIGNERS",
        "2 REVISIONS ONLY",
      ],
      heading: "FORMATS: JPEG ONLY",
      featuresTwo: [
        "24 - 48 HOURS TURN AROUND TIME",
        "100% OWNERSHIP RIGHTS",
        "100% SATISFACTION GUARANTEE",
      ],
    },
    {
      title: "SPECIAL LOGO PACKAGE",
      price: "$65",
      featuresOne: [
        "5 ORIGINAL LOGO CONCEPTS",
        "5 DEDICATED LOGO DESIGNERS",
        "3 REVISIONS",
        "WITH GREY SCALE FORMAT",
        "FREE ICON DESIGN",
      ],
      heading: "FORMATS: JPEG, PNG, EPS, SVG",
      featuresTwo: [
        "24-48 HOURS TURN AROUND TIME",
        "100% SATISFACTION GUARANTEE",
        "100% OWNERSHIP RIGHTS",
        "MONEY BACK GUARANTEE*",
        "DEDICATED ACCOUNT MANAGER",
      ],
    },
    {
      title: "DIAMOND LOGO PACKAGE",
      price: "$235",
      featuresOne: [
        "UNLIMITED LOGO CONCEPTS",
        "UNLIMITED REVISIONS",
        "BY 2 DEDICATED TEAM OF DESIGNERS",
        "CUSTOM STATIONERY DESIGN",
        "2 NO'S FLYER OR BI-FOLD BROCHURES",
      ],
      heading: "ALL FINAL FILES FORMAT:",
      featuresTwo: [
        "(AI, PSD, EPS, PNG, GIF, JPG, PDF)",
        "100% OWNERSHIP RIGHTS",
        "100% SATISFACTION GUARANTEE",
        "100% UNIQUE DESIGN GUARANTEE",
      ],
    },
    {
      title: "INFINITE LOGO PACKAGE",
      price: "$300",
      featuresOne: [
        "UNLIMITED LOGO CONCEPTS",
        "UNLIMITED REVISIONS",
        "BY 2 DEDICATED TEAM OF DESIGNERS",
        "CUSTOM STATIONERY DESIGN",
        "3 SOCIAL MEDIA DESIGN",
        "2 NO'S FLYER OR BI-FOLD BROCHURES",
      ],
      heading: "ALL FINAL FILES FORMAT:",
      featuresTwo: [
        "(AI, PSD, EPS, PNG, GIF, JPG, PDF)",
        "100% OWNERSHIP RIGHTS",
        "100% SATISFACTION GUARANTEE",
        "100% UNIQUE DESIGN GUARANTEE",
      ],
    },
  ];

  return (
    <section className="py-20">
      <h2
        className="text-5xl font-bold uppercase text-center text-black-900 mb-8"
        data-aos="fade-down"
      >
        Graphic Packages
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8 max-w-7xl ml-6 mx-auto">
        {packages.map((pkg, index) => (
          <div
            key={index}
            className="bg-white shadow-lg flex flex-col justify-between min-h-[450px] max-w-xs mx-auto 
            lg:w-[24vw] w-[70vw] border-2 border-blue-600 rounded-2xl"
            data-aos="fade-up"
            data-aos-delay={index * 100}  
          >
            <div>
              <h3 className="text-[18px] text-lg pt-6 font-semibold text-center font-poppins text-blue-800">
                {pkg.title}
              </h3>
              <p className="text-3xl font-semibold text-black mt-2 text-right pr-2">
                {pkg.price} <span className="text-sm text-gray-500">USD</span>
              </p>
              <div className="mt-4 text-center">
              <a href="/Contact">
                <button className=" border bg-blue-700 border-blue-500 text-white px-20 py-2 rounded-lg hover:bg-blue-700 hover:text-black transition text-1xl">
                  Book Now
                </button>
              </a>
              </div>
              <div className="border-2 p-2 m-3 rounded-xl border-blue-400">
              <ul className="mb-3 space-y-2 text-gray-700 text-sm">
                {pkg.featuresOne.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <FaCheckCircle className="text-blue-500 text-lg mr-1" />
                    <span>{feature}</span>
                  </li>
                ))}
                </ul>
                <h1>{pkg.heading}</h1>
                <ul className="mt-3 space-y-2 text-gray-700 text-sm  ">
                {pkg.featuresTwo.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <FaCheckCircle className="text-blue-500 text-lg mr-1" />
                    <span>{feature}</span>
                  </li>
                ))}
                </ul>
               </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Graphic_pack;


// import React, { useEffect } from 'react'
// import { Link } from 'react-router-dom'
// import AOS from 'aos'
// import 'aos/dist/aos.css'
// import graphic_one from '../assets/Package/Graphic_1.jpg'
// import graphic_Two from '../assets/Package/Graphic_2.jpg'
// import graphic_Three from '../assets/Package/Graphic_3.jpg'
// import graphic_foure from '../assets/Package/Graphic_4.jpg'

// const Graphic_pack = () => {
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true })
//   }, [])

//   return (
//     <section className="bg-gradient-to-b from-[#d7d3f5] via-[#e5d8ed] to-[#c0e3ec]
//     py-20 px-1 md:px-2 text-center overflow-hidden absolute" id='Graphic_pack'>
//       <p className='text-green-900 font-mono font-semibold my-4 underline text-xl animate-scrollX whitespace-nowrap absolute w-[75vw]'>Get 10% OFF – Only for the First 1000 Customers!</p>
//       <h1 className='uppercase text-3xl font-extrabold font-roboto mb-4 lg:mb-4 mt-14 text-black'>Graphic Packages</h1>
//       <div className='lg:flex cursor-pointer' data-aos="fade-up">
//         <img className='w-[100vw] lg:w-[25vw] h-[75vh] pb-2 rounded-l-2xl' src={graphic_one} alt="" />
//         <img className='w-[100vw] lg:w-[25vw] h-[85vh] pb-2 rounded-bl-3xl' src={graphic_Two} alt="" />
//         <img className='w-[100vw] lg:w-[25vw] h-[85vh] pb-2' src={graphic_Three} alt="" />
//         <img className='w-[100vw] lg:w-[25vw] h-[85vh] pb-2 rounded-r-2xl' src={graphic_foure} alt="" />
//       </div>
//       <Link to='/Contact'>
//         <button className="bg-blue-700 text-white px-6 py-2 mt-5 rounded-full hover:bg-blue-800 transition">
//           Contact Now
//         </button>
//       </Link>
//     </section>
//   )
// }

// export default Graphic_pack

// const Graphic_pack = () => {
//   return (
//     <div className="py-24 px-6 md:px-20 bg-gradient-to-b from-blue-50 to-white" 
//     >Graphic_pack
    
//     </div>
//   )
// }

// export default Graphic_pack