import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import MainL from '../../assets/website_Recuirment/picture.png'
import { FaCheckCircle } from "react-icons/fa"

const MarketingSolution = () => {
    useEffect(()=>{
        AOS.init({ 
            duration: 1000, 
            once: true,
        })
    },[])
  return (
      <>
      <section
        style={{height: "calc(100vh)"}}   
        className="w-full bg-gradient-to-bl from-blue-100 via-white to-white pb-16">
        <div className="lg:flex lg:pt-[10vh] pt-0">
        
        <div id="Left" 
        data-aos='fade-up' 
        data-aos-delay={100} 
        className="flex items-center justify-center lg:w-[60vw] lg:h-[80vh] h-[50vh]">
          <div className="w-80 h-96 bg-blue-100 rounded-3xl"></div> 
          <img className="fixed z-30" src={MainL} alt=""/>
        </div>

        <div id="Right" 
        data-aos='fade-right'   
        data-aos-delay={200} 
        className="absolute z-10 lg:w-[53vw] lg:h-[80vh] h-[40vh] lg:ml-[103vh] pl-7">
          
        <h1 className="lg:text-4xl text-3xl capitalize py-5 pt-5 font-inter">Comprehensive Marketing Solutions</h1>
          
        <p className=" text-gray-600 leading-normal font-roboto">We offer a full suite of digital marketing services to ensure all aspects of your online presence are <br />
        optimized for success. From boosting your website's SEO to managing pay-per-click (PPC) <br/>
        advertising campaigns.</p>
          
        <div className="  w-full h-[40vh] text-sm text-black font-inter pt-8">
            <div className="flex items-center gap-2 bg-blue-100 mb-5 rounded-full p-2 py-1 lg:w-[35vw]">
                <FaCheckCircle className="text-blue-700 text-lg"/><span>SEO techniques to increase organic search visibility</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-100 mb-5 rounded-full p-2 py-1 lg:w-[35vw]">
                <FaCheckCircle className="text-blue-700 text-lg"/><span>Precision-targeted PPC campaigns that maximize ad spend</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-100 mb-5 rounded-full p-2 py-1 lg:w-[35vw]">
                <FaCheckCircle className="text-blue-700 text-lg"/><span>Social media strategies to build stronger customer engagement</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-100 mb-5 rounded-full p-2 py-1 lg:w-[35vw]">
                <FaCheckCircle className="text-blue-700 text-lg"/><span>Advanced analytics to track campaign success and areas for growth</span>
            </div>
            <a href="/Digital_marketing">
            <button className="font-inter text-sm py-1.5 text-blue-900 lg:mt-2 border-b border-blue-900">
                Learn More
            </button>
            </a>
        </div>

        
        </div> 
        
       
        
        </div>
        </section>
      </>
    );
}

export default MarketingSolution