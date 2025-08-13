import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaCheckCircle } from 'react-icons/fa';


const  Ecommerce_pack = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const packages = [
    {
      title: "E-COMMERCE BASIC PACKAGE",
      price: "$415",
      USD:"USD",
      Button: "Book Now",
      className: "bg-blue-700 border-blue-500 text-white hover:text-black px-6 py-2 rounded-lg cursor-pointer",
      features: [
        "THEME BASED DESIGN",
        "2 BANNER DESIGNS",
        "SLIDING BANNER",
        "3 STOCK PHOTOS",
        "2 REVISIONS",
        "HOVER EFFECTS",
        "UP TO 10 PRODUCTS",
        "UP TO 3 CATEGORIES",
        "CONTENT/INVENTORY",
        "MANAGEMENT SYSTEM",
        "EASY PRODUCT SEARCH BAR",
        "SHOPPING CART INTEGRATION",
        "PAYMENT MODULE INTEGRATION",
        "DIRECT CHECKOUT",
        "SIGN UP CHECKOUT",
        "WISHLIST",
        "COMPLETE W3C VALIDATION",
        "TEAM OF DESIGNERS AND DEVELOPERS",
        "COMPLETE DEPLOYMENT",
        "COMPLETE SOURCE FILES",
        "DEDICATED PROJECT MANAGER",
        "100% OWNERSHIP RIGHTS",
        "100% SATISFACTION GUARANTEE",
        "NO MONTHLY OR ANY HIDDEN FEE",
      ],
    },
    {
      title: "E-COMMERCE START UP PACKAGE",
      price: "$635",
      USD:"USD",
      Button: "Book Now",
      className: "bg-blue-700 border-blue-500 text-white hover:text-black px-6 py-2 rounded-lg cursor-pointer",
      features: [
      "HIGH-END THEME BASED DESIGN",
      "5 BANNER DESIGNS",
      "SLIDING BANNER",
      "5 STOCK PHOTOS",
      "4 REVISIONS",
      "HOVER EFFECTS",
      "UP TO 25 PRODUCTS",
      "UP TO 5 CATEGORIES",
      "CONTENT/INVENTORY MANAGEMENT",
      "EASY PRODUCT SEARCH BAR",
      "SHOPPING CART INTEGRATION",
      "PAYMENT MODULE INTEGRATION",
      "DIRECT CHECKOUT",
      "SIGN UP CHECKOUT",
      "WISHLIST",
      "SOCIAL MEDIA PAGES INTEGRATION",
      "SITEMAP",
      "COMPLETE W3C VALIDATION",
      "DEDICATED TEAM OF DESIGNERS",
      "AND DEVELOPERS",
      "COMPLETE DEPLOYMENT",
      "COMPLETE SOURCE FILES",
      "DEDICATED PROJECT MANAGER",
      "100% OWNERSHIP RIGHTS",
      "100% SATISFACTION GUARANTEE",
      "NO MONTHLY OR ANY HIDDEN FEE",
      ],
    },
    {
      title: "E-COMMERCE PROFESSIONAL PACKAGE",
      price: "$999",
      USD:"USD",
      Button: "Book Now",
      className: "bg-blue-700 border-blue-500 text-white hover:text-black px-6 py-2 rounded-lg cursor-pointer",
      features: [
        "CUSTOMIZED THEME BASED DESIGN",
        "7 BANNER DESIGNS",
        "SLIDING BANNER",
        "7 STOCK PHOTOS",
        "6 REVISIONS",
        "HOVER EFFECTS",
        "UP TO 100 PRODUCTS",
        "UP TO 10 CATEGORIES",
        "CONTENT/INVENTORY MANAGEMENT",
        "MOBILE RESPONSIVE",
        "EASY PRODUCT SEARCH BAR",
        "SHOPPING CART INTEGRATION",
        "PAYMENT MODULE INTEGRATION",
        "DIRECT CHECKOUT",
        "SIGN UP CHECKOUT",
        "WISHLIST",
        "SOCIAL MEDIA PAGES INTEGRATION",
        "SITEMAP",
        "COMPLETE W3C VALIDATION",
        "DEDICATED TEAM OF DESIGNERS",
        "AND DEVELOPERS",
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
        className="text-5xl font-bold font-roboto text-center uppercase text-black mb-8 mt-10"
        data-aos="fade-down"
      >
        E-COMMERCE Packages
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 max-w-7xl mx-auto">
        {packages.map((pkg, index) => (
          <div
            key={index}
            className="bg-white shadow-lg flex flex-col justify-between min-h-[260px] max-w-xs mx-auto 
            lg:w-[30vw] w-[70vw] rounded-2xl border-2 border-blue-500"
            data-aos="fade-up"
            data-aos-delay={index * 100}  
          >
            <div>
              <h3 className="font-inter text-center text-lg p-6 pb-0 font-semibold text-blue-800">
                {pkg.title}
              </h3>
              <p className="py-3 pr-3 text-3xl font-semibold text-black mt-2 text-right">
                {pkg.price} <span className="text-sm text-gray-500">{pkg.USD}</span>
              </p>
              <a href="/Contact">
                <div className={`mx-5 text-center ${pkg.className}`}>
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


export default Ecommerce_pack