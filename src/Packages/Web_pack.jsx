import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaCheckCircle } from 'react-icons/fa';


const  Web_pack = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const packages = [
    {
      title: "REVAMP WEBSITE PACKAGE",
      price: "$155",
      USD:"USD",
      Button: "Book Now",
      className:  " bg-blue-700 border-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-700 hover:text-black cursor-pointer text-center",
      features: [
        "1 PAGE WEBSITE DESIGN",
        "HTML BASED",
        "1 BANNER DESIGN",
        "2 REVISIONS",
        "COMPLETE W3C CERTIFIED HTML",
        "COMPLETE DEPLOYMENT",
        "COMPLETE SOURCE FILES",
        "DEDICATED PROJECT MANAGER",
        "100% OWNERSHIP RIGHTS",
        "100% SATISFACTION GUARANTEE",
        "NO MONTHLY OR ANY HIDDEN FEE",
      ],
      classNameOne:"max-h-[77vh]",  
    },
    {
      title: "START UP WEBSITE PACKAGE",
      price: "$255",
      USD:"USD",
      Button: "Book Now",
      className:"bg-blue-700 border-blue-500 text-white hover:text-black px-6 py-2 rounded-lg hover:bg-blue-700 cursor-pointer text-center",
      features: [
        "3 PAGE WEBSITE DESIGN",
        "REACT BASED",
        "2 BANNER DESIGN",
        "SLIDING BANNER",
        "3 REVISIONS",
        "2 STOCK PHOTOS (YOU CAN PROVIDE)",
        "CONTACT/QUERY FORM",
        "COMPLETE W3C CERTIFIED HTML",
        "COMPLETE DEPLOYMENT",
        "COMPLETE SOURCE FILES",
        "DEDICATED PROJECT MANAGER",
        "100% OWNERSHIP RIGHTS",
        "100% SATISFACTION GUARANTEE",
        "NO MONTHLY OR ANY HIDDEN FEE",
      ],
      classNameOne:"max-h-[89vh]", 
    },
    {
      title: "PROFESSIONAL WEBSITE PACKAGE",
      price: "$545",
      USD:"USD",
      Button: "Book Now",
      className: " bg-blue-700 border-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-700 hover:text-black cursor-pointer text-center",
      features: [
        "UP TO 5 PAGES WEBSITE DESIGN",
        "3 BANNER DESIGNS",
        "CONTACT/QUERY FORM",
        "SLIDING BANNER",
        "HOVER EFFECTS",
        "6 REVISIONS",
        "3 STOCK PHOTOS",
        "CONTENT MANAGEMENT (WORDPRESS)",
        "COMPLETE W3C CERTIFIED HTML",
        "INDUSTRY-SPECIFIED TEAM OF",
        "EXPERT DESIGNERS AND DEVELOPERS",
        "COMPLETE DEPLOYMENT",
        "COMPLETE SOURCE FILES",
        "DEDICATED PROJECT MANAGER",
        "100% OWNERSHIP RIGHTS",
        "100% SATISFACTION GUARANTEE",
        "NO MONTHLY OR ANY HIDDEN FEE",
      ],
    },
  ];

  return (
    <section className="py-5 px-6">
      <h2
        className="text-5xl font-bold uppercase font-roboto text-center text-black mb-8"
        data-aos="fade-down">
        Website Designing Packages
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 max-w-7xl mx-auto">
        {packages.map((pkg, index) => (
          <div
            key={index}
            className={`bg-white shadow-lg flex flex-col justify-between ${pkg.classNameOne} max-w-xs mx-auto lg:w-[23vw] w-[70vw] border-2 border-blue-500 rounded-2xl`}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="">
              <h3 className="font-roboto text-center pt-5 text-lg font-semibold text-blue-800">
                {pkg.title}
              </h3>
              <p className="py-3 pr-3 text-3xl font-semibold  text-black text-right">
                {pkg.price} <span className="text-sm text-gray-500">{pkg.USD}</span>
              </p>
              <a href="/Contact">
                <div className={`mx-5 ${pkg.className}`}>
                  {pkg.Button}
                </div>
              </a>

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

export default  Web_pack;
