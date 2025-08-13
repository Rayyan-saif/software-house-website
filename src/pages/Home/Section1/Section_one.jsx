import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import MainR from '../../../assets/website_Recuirment/Main2.png'

const Section_one = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>
    <section
      style={{height: "calc(100vh)"}}   
      className="w-[98vw] bg-gradient-to-br from-blue-200 via-white to-white py-16">
      <div className="lg:flex lg:pt-[10vh]">
      <div 
      id="Left" 
      data-aos='fade-right'   
      data-aos-delay={200} 
      className="lg:w-[60vw] lg:h-[80vh] h-[40vh] pl-11">
        
        <h1 className="lg:text-6xl text-3xl capitalize py-5 pt-10 font-inter">Accelerating your business growth through innovative and tailored solutions</h1>
        
        <p className="text-xl text-gray-600 leading-normal font-roboto">At Virtunests, we bring together innovation, strategy, and <br /> creativity to deliver personalized digital marketing solutions that <br /> drive real results.</p>
        <a href="/Contact">
        <button className="font-inter font-semibold text-sm px-5 py-2.5 rounded-full bg-blue-500 hover:bg-blue-600 text-white mt-6">Get started</button>
        </a>
      
      </div> 
      
      <div id="Right" data-aos='fade-up' data-aos-delay={100} className="flex relative lg:items-end items-center justify-center lg:w-[40vw] lg:h-[100vh] h-[55vh]">
        <div className="lg:w-96 lg:h-96 w-80 h-60 mb-40
        lg:ml-10 bg-blue-100 rounded-3xl"></div>
        <img className="lg:h-[115vh] w-full h-[70vh] object-cover lg:mb-40 mb-20 absolute z-30" src={MainR} alt=""/>
      </div>
      </div>
      </section>
    </>
  );
};

export default Section_one;
