import React from 'react'


const Carts = ({imgs,text,pragraph}) => {
  return (
    <div className='group hover:bg-blue-500 bg-blue-50 h-44 lg:w-72 lg:h-80 flex-shrink-0 p-5 rounded-3xl shadow-sm cursor-pointer flex flex-col w-52 hover:scale-150 transition duration-500 hover:[animation-play-state:paused]' 
    data-aos="zoom-in"
    data-aos-delay={200}>
        <div className='h-5/6'>
        <div className=' lg:w-[4vw] w-[15vw] p-2 flex items-center justify-center bg-blue-100 rounded-full
        group-hover:bg-white'>
        <img className='w-16 lg:w-9' src={imgs} alt="logo" />
        </div>
        <h1 className='text-2xl font-bold mt-2 mb-2 font-roboto lg:text-left text-center group-hover:text-white'>{text}</h1>
        <p className='hidden lg:block lg:text-balance text-gray-700 font-poppins text-sm capitalize group-hover:text-white pb-5'>  {pragraph}</p>
        </div>
        <div className='mt-4'>
        <button className='group-hover:text-white group-hover:bg-white/20 text-blue-500 ml-32 bg-blue-100 w-[9vw] py-1 rounded-full hidden lg:flex justify-center'>Read More</button>
        </div>
    </div>
  )
}

export default Carts;