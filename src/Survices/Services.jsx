import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Carts from '../pages/Home/Section2/Carts'
import Digital_logo from '../assets/website_Recuirment/Icon/Digital_log.png'
import Graphic_logo from '../assets/website_Recuirment/Icon/Graph-logo2.png'
import Web_logo from '../assets/website_Recuirment/Icon/Web1-logo.png'
import Seo_logo from '../assets/website_Recuirment/Icon/SEO.png'
import Applic_logo from '../assets/website_Recuirment/Icon/Application-logo.png'
import Domain_logo from '../assets/website_Recuirment/Icon/Domain-logo2.png'


const Services = () => {
  useEffect(() => {
      AOS.init({ duration: 1000, once: true })
    }, [])
  return (
    <>
    <section>
    <div
    className='w-full text-left bg-gradient-to-b from-blue-100 via-white to-white h-auto pt-16 lg:pt-20 
    md:h-[80vh] lg:h-[110vh]'>
        
        <div className='w-full' data-aos="fade-up">    
            <h1 className='text-black font-inter text-center lg:text-5xl font-bold pb-3 uppercase text-3xl'>Our Services</h1>
            
            <p className='text-[17px] text-center capitalize text-gray-600 
            pt-5 pb-10 font-poppins'>Empower your business with our comprehensive IT solutions. <br/> From software development to network security, we provide tailored services to drive your success.</p>
        </div>

        {/* Carts */}
     <div className="overflow-hidden mx-auto py-6 text-left">
      <div className="flex w-max gap-4 px-4 animate-slide transition-transform 
      duration-300 ease-in-out hover:scale-105 
      hover:[animation-play-state:paused]">
    {
      [...Array(3)].flatMap(() => [
        <Carts
          key="graphic"
          imgs={Graphic_logo}
          text="Graphic Design"
          pragraph="Graphic design communicates art for the first visual impression, crucial for business success and competitiveness. We sketch client’s ideas to create impactful designs that resonate with their target audience."
        />,
        <Carts
          key="web"
          imgs={Web_logo}
          text="Web Development"
          pragraph="Our expert Development Team designs responsive websites to meet your business needs, engaging customers and ensuring continued growth. Let us create the perfect online landscape for your success."
        />,
        <Carts
          key="seo"
          imgs={Seo_logo}
          text="SEO"
          pragraph="Boost your online presence with our SEO services. We optimize your website, improve search engine rankings, and drive organic traffic to enhance your business visibility and profitability."
        />,
        <Carts
          key="app"
          imgs={Applic_logo}
          text="Mobile Applications"
          pragraph="Enhance and streamline your business with our mobile application services. We develop user-friendly apps tailored to meet your specific needs, engaging your audience and boosting your business."
        />,
        <Carts
          key="digital"
          imgs={Digital_logo}
          text="Digital Marketing"
          pragraph="With our Digital Marketing Services, we help companies grow online and attract new customers. Utilizing a combination of social media, PPC, and SEO."
        />,
        <Carts
          key="domain"
          imgs={Domain_logo}
          text="E-commerce Solutions"
          pragraph="Launch powerful, user-friendly online stores that drive sales, streamline operations, and scale with your business."


        />,
      ])
    }
      </div>
    </div>
    
    </div>   
    </section>
    </>
  )
}

export default Services