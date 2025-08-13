import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Folio = ({text,image,title}) => {
      useEffect(() => {
            AOS.init({ duration: 1000, once: true })
          }, [])
    return(
        <div className=' h-48 w-44 lg:w-56 lg:h-56 flex-shrink-0 rounded-lg cursor-pointer
        items-center justify-end lg:my-5 my-5'
        data-aos="zoom-in"
        data-aos-delay={200}>
        <div className='relative w-full flex justify-center'>
        <img className="bg-gray-100 w-40 h-48 lg:w-64 lg:h-64 rounded-xl object-cover object-center border-2 border-gray-300 shadow-lg"
        src={image} 
        alt={title}
        />
        </div>
        <div className='bg-white/95 absolute mb-2 lg:w-[14vw] w-[40vw] -mt-16 lg:ml-4 p-2 rounded-xl z-30'>
        <h1 className='text-[14px] font-poppins font-semibold text-black'>{text}</h1>
        <p className='text-[13px] capitalize text-gray-700'>{title}</p>
        </div>
        </div>
    )
}

export default Folio