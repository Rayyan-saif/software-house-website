import { Link } from 'react-router-dom';
import React, { useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Blogs = ({ id, image, title, description }) => {
  React.useEffect(() => {
      AOS.init({ duration: 1000, once: true })
  }, 
[])
  return (
    <div className="group cursor-pointer rounded-xl shadow-md overflow-hidden bg-gray-50 hover:bg-blue-300" data-aos="zoom-in" data-aos-delay={150}>
      <img src={image} alt={title} className="w-full h-48 object-cover p-2 rounded-2xl" />

      <div className="p-5">
        <div className='h-[30vh] '>
        <h2 className="text-lg font-inter font-bold text-black mb-2">{title}</h2>
        <p className="text-gray-800 font-roboto text-sm mb-4 line-clamp-3">
          {description}
        </p>
        </div>
        <Link
          to={`/${id}`}
          className="text-blue-500 group-hover:text-black group-hover:bg-white bg-blue-100 rounded-full py-2 px-4 hover:underline font-semibold">
          Read More
        </Link>
      </div>
    </div>
  );
};

export default Blogs