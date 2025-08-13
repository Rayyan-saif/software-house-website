import React from 'react'
import bgImage from '../../../assets/website_Recuirment/OurServices.webp'
import Carts from './Carts'
import Digital_logo from '../../../assets/website_Recuirment/Icon/Digital_log.png'
import Graphic_logo from '../../../assets/website_Recuirment/Icon/Graph-logo.png'
import Web_logo from '../../../assets/website_Recuirment/Icon/Web1-logo.png'
import Seo_logo from '../../../assets/website_Recuirment/Icon/SEO.png'
import Applic_logo from '../../../assets/website_Recuirment/Icon/Application-logo.png'
import Domain_logo from '../../../assets/website_Recuirment/Icon/Domain-logo.jpg'

const SectionTwo = () => {
  return (
   <section>
    <div
    className='w-full text-center pt-14 lg:pt-10 bg-cover flex flex-col h-[102vh] 
    md:h-[85vh] lg:h-[102vh] bg-gradient-to-l from-blue-300 to-blue-600'>
        
        <div className='absolute z-20 text-center w-full'>
            
            <h1 className='text-black font-serif bg-white text-center lg:text-4xl font-bold py-3 uppercase text-3xl'>Our Services</h1>
            
            <p className='text-2xl text-inheritbalance capitalize font-semibold text-white 
            pt-7 pb-7 font-mono '>Empower your business with our comprehensive IT solutions. From software development to network <br/> security, we provide tailored services to drive your success.</p>


        {/* Carts */}
            <div className="
                grid grid-cols-2 gap-4 px-4
                lg:flex lg:space-x-4 lg:overflow-x-auto scrollbar-none">
            <Carts 
            imgs={Graphic_logo}
            text="Graphic Design"
            pragraph="Graphic design communicates art for the first visual impression, crucial for business success and competitiveness. We sketch client’s ideas to create impactful designs that resonate with their target audience." 
             />
            
            <Carts 
            imgs={Web_logo}
            text="Web Development"
            pragraph="Our expert Development Team designs responsive websites to meet your business needs, engaging customers and ensuring continued growth. Let us create the perfect online landscape for your success." />
            
            <Carts 
            imgs={Seo_logo} 
            text="SEO"
            pragraph="Boost your online presence with our SEO services. We optimize your website, improve search engine rankings, and drive organic traffic to enhance your business visibility and profitability." />
            
            <Carts 
            imgs={Applic_logo} 
            text="Mobile Applications"
            pragraph="Enhance and streamline your business with our mobile application services. We develop user-friendly apps tailored to meet your specific needs, engaging your audience and boosting your business." />
            
            <Carts 
            imgs={Digital_logo}
             text="Digital Marketing"
             pragraph="With our Digital Marketing Services, we help companies grow online and attract new customers. Utilizing a combination of social media, PPC, and SEO." />
            
            <Carts 
            imgs={Domain_logo} 
            text="Domain & Hosting"
            pragraph="Experience seamless online presence with our web hosting services. We offer reliable hosting solutions, ensuring your website is fast, secure, and always accessible to your audience." />
            </div>
        </div>
    </div>
        
   
   </section>
  )
}

export default SectionTwo