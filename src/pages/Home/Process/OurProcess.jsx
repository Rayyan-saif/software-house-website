import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import RightImg from '../../../assets/website_Recuirment/Services.webp'
import { FaCheckCircle } from "react-icons/fa"
import { FaPeopleGroup } from 'react-icons/fa6';

const OurProcess = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  const steps = [
    {
      title: "Discovery",
      desc: "We understand your goals, target audience, and vision.",
    },
    {
      title: "Strategy & Design",
      desc: "We plan, design, and present a modern solution tailored to you.",
    },
    {
      title: "Development",
      desc: "We build your project with latest tech, optimized for performance.",
    },
    {
      title: "Launch & Support",
      desc: "After launch, we provide full support and ongoing improvement.",
    },
  ]

  return (
    <section 
    className="py-20 px-6 md:px-12 lg:flex" 
    id="process" 
    data-aos="fade-up"
    >
      <div id='Left' className='lg:w-[51vw]  text-left '>
      <h2 className="text-3xl md:text-4xl font-inter text-black capitalize">
        Tailored digital strategies
      </h2>
      <p className='pb-8 pt-5 text-gray-600'>Our team conducts in-depth research on your target audience, competitors, and industry trends to
      develop strategies that resonate with your brand identity and align with your business objectives.</p>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-blue-100 p-4 rounded-xl text-left transition duration-300 cursor-pointer"
            data-aos="zoom-in"
            data-aos-delay={index * 150}>
          <div className='flex items-center gap-4'>
          <FaCheckCircle className='text-blue-500 text-xl lg:block hidden'/><h3 className="text-xl font-semibold text-blue-700 font-poppins">{step.title}</h3>
          </div>
            <p className="text-gray-700 text-sm font-inter mt-2">{step.desc}</p>
          </div>
        ))}
      </div>
      </div>
      
      <div id='Right' className='relative items-end flex lg:w-[32vw] lg:ml-20'  data-aos="fade-right"
      data-aos-delay={150}>
        
        <img className='h-[70vh] w-[70vw] rounded-full lg:block hidden' src={RightImg} alt="" />
        
        <span className='absolute font-bold text-white -ml-10 mb-5 bg-blue-500 w-[16vw] p-2 rounded-lg lg:flex flex-col items-center z-30 hidden font-inter'> 
        <span className='flex gap-1 justify-center items-center'><FaPeopleGroup className='text-white text-2xl'/>96%</span>
        <span className='text-white px-3'>Successful clients</span>
        </span>
      </div>
    </section>
  )
}

export default OurProcess
