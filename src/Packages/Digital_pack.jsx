import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaCheckCircle } from 'react-icons/fa';


const  Digital_pack = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const packages = [
    {
      title: "SOCIAL MEDIA MARKETING BASIC PACKAGE",
      price: "$255",
      USD:"USD",
      Button: "Book Now",
      className: "bg-blue-700 border-blue-500 text-white hover:text-black px-6 py-2 rounded-lg cursor-pointer",
      features: [
        "OPTIMIZED SOCIAL MEDIA PROFILES",
        "AD SPENT NOT INCLUDED",
        "1 BANNER DESIGN",
        "CAMPAIGN TYPE SETUP",
        "1 CAMPAIGN SETUP",
        "AWARENESS",
        "ENGAGEMENT",
        "LIKES",
        "CREATIVES",
        "3 STATIC POST DESIGN",
        "FEATURES",
        "CONTENT SCHEDULING",
        "MONTHLY CALENDAR",
        "CONTENT CREATION",
        "3 REVISIONS",
        "COMMUNITY BUILDING",
        "MONTHLY ANALYTICS & INSIGHTS",
      ],
    classNameOne:"max-h-[105vh]",
    },
      {
      title: "SOCIAL MEDIA MARKETING STARTUP PACKAGE",
      price: "$345",
      USD:"USD",
      Button: "Book Now",
      className:"bg-blue-700 border-blue-500 text-white hover:text-black px-6 py-2 rounded-lg cursor-pointer",
      features: [
      "OPTIMIZED SOCIAL MEDIA PROFILES",
      "AD SPENT NOT INCLUDED",
      "CAMPAIGN TYPE SETUP",
      "2 CAMPAIGN SETUP",
      "AWARENESS",
      "ENGAGEMENT",
      "SIGNUP",
      "LIKES",
      "MESSAGES",
      "CREATIVES",
      "4 STATIC POST DESIGN",
      "CAROUSEL POST DESIGNS",
      "FEATURES",
      "CONTENT SCHEDULING",
      "MONTHLY CALENDAR",
      "CONCEPTUALIZATION",
      "VISUAL DEVELOPMENT",
      "CONTENT CREATION",
      "COMMUNITY BUILDING",
      "SOCIAL MEDIA CROSS PROMOTION",
      "MONTHLY ANALYTICS & INSIGHTS",
      "REPORTING: ONCE A MONTH",
      "DELIVERABLES: PER MONTH",
      ],
    classNameOne:"max-h-[130vh]", 
    },
     {
      title: "SOCIAL MEDIA MARKETING BOOSTER PACKAGE",
      price: "$425",
      USD:"USD",
      Button: "Book Now",
      className: "bg-blue-700 border-blue-500 text-white hover:text-black px-6 py-2 rounded-lg cursor-pointer",
      features: [
        "FACEBOOK & INSTAGRAM",
        "OPTIMIZED SOCIAL MEDIA PROFILES",
        "AD SPENT NOT INCLUDED",
        "CAMPAIGN TYPE SETUP",
        "SLIDING BANNER",
        "CAMPAIGN TYPE SETUP",
        "3 CAMPAIGN SETUP",
        "ENGAGEMENT",
        "AWARENESS",
        "SIGNUP",
        "LIKES",
        "REMARKETING",
        "LEAD GENERATION",
        " STORE TRAFFIC",
        "MESSAGES",
        "CREATIVES",
        "8 STATIC POST DESIGN",
        "1 ANIMATED POST DESIGN",
        "CAROUSEL POST DESIGNS",
        "FEATURES",
        "CONTENT SCHEDULING",
        "MONTHLY CALENDAR",
        "CONCEPTUALIZATION",
        "VISUAL DEVELOPMENT",
        "CONTENT CREATION",
        "COMMUNITY BUILDING",
        "SOCIAL MEDIA CROSS PROMOTION",
        "MONTHLY ANALYTICS & INSIGHTS",
        "ASSIST CONVERSION",
        
      ],
    },
  ];

  return (
    <section className="py-5 px-6 text-left">
      <h2
        className="text-5xl font-bold uppercase text-center text-black mb-8 mt-10"
        data-aos="fade-down"
      >
        Digital Marketing Packages
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 max-w-7xl mx-auto">
        {packages.map((pkg, index) => (
          <div
            key={index}
            className={`bg-white shadow-lg flex flex-col justify-between ${pkg.classNameOne} max-w-xs mx-auto lg:w-[23vw] w-[70vw] border-2 border-blue-500 rounded-2xl`}
            data-aos="fade-up"
            data-aos-delay={index * 100}  
          >
            <div className="text-center">
              <h3 className="font-inter p-6 pb-0 text-lg font-semibold text-blue-800">
                {pkg.title}
              </h3>
              <p className="text-3xl font-semibold text-black mt-2 text-right">
                {pkg.price} <span className="text-sm text-gray-500 pr-3">{pkg.USD}</span>
              </p>
              <div className="my-4">
                <a href="/Contact">
                <div className={`mx-5 ${pkg.className}`}>
                  {pkg.Button}
                </div>  
                </a>
              </div>
              <ul className="mt-6 space-y-1 text-gray-700 text-sm p-2 m-3 rounded-xl border-2 border-blue-500">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <FaCheckCircle className="text-blue-500 text-lg" />
                    <span>{feature}</span>
                  </li>
                ))}
                </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Digital_pack