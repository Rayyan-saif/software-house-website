import React from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

import Package1 from '../assets/website_Recuirment/gym.jpg'
import Package2 from '../assets/website_Recuirment/Main.jpg' 
import Package3 from '../assets/website_Recuirment/digital-marketing.jpg' 
import Package4 from '../assets/website_Recuirment/E-commerce.jpg' 
import { Link } from 'react-router-dom'
import Graphic_pack from './Graphic_pack'
import Web_pack from './Web_pack'
import Digital_pack from './Digital_pack'
import Ecommerce_pack from './Ecommerce_pack'

// Add more if needed

const packages = [
  {
    title: 'Basic to Advance Graphic Pack',
    image: Package1,
    price: 'Usd. $25 - $449',
    features: 'Logo • Social Media • 3 Revisions',
    link : '/Graphic_pack',
    category : 'Graphic',
  },
  {
    title: 'Website Design Pack',
    image: Package2,
    price: 'Usd. $155 - $545',
    features: 'Pages • Responsive • Hosting Setup',
    link : '/Web_pack',
    category : 'Web',
  },
  {
    title: 'Digital Starter Pack',
    image: Package3,
    price: 'Usd. $255 - $425',
    features: 'Graphics • Landing Page • Social Setup',
    link : '/Digital_pack',
    category : 'Digital',
  },
  
  {
    title: 'E-commerce Starter Pack',
    image: Package4,
    price: 'Usd. $415 - $999',
    features: 'pages • Landing Page • Social Setup',
     link : '/Ecommerce_pack',
     category : 'E-commerce',
  },
]

const Packages = () => {
  React.useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  return (
    <section className="bg-gradient-to-br from-blue-100 via-white to-blue-00" id="packages">
      
      <Graphic_pack/>
      <Web_pack/>
      <Digital_pack/>
      <Ecommerce_pack/>
      {/* <div data-aos="fade-up" className="text-center mb-12">
        <h2 className="text-5xl font-extrabold font-inter text-blue-900">Our Packages</h2>
        <p className="mt-3 text-gray-600 font-roboto text-2xl">Choose the best fit for your business needs</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {packages.map((pkg, index) => (
          <div
            key={index}
            data-aos="zoom-in"
            className="bg-white border border-blue-200 rounded-3xl shadow-2xl hover:shadow-blue-300 transition-all overflow-hidden group"
          >
            <img
              src={pkg.image}
              alt={pkg.title}
              className="w-full h-60 object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-blue-800 mb-2">{pkg.title}</h3>
              <p className="text-gray-600 mb-2">{pkg.features}</p>
              <p className="text-xl text-blue-700 font-semibold mb-4">{pkg.price}</p>
              
              <Link to={pkg.link}>
              <button className="bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition">
                View {pkg.category} Packages
              </button>
              </Link>
            </div>
          </div>
        ))}
      </div> */}
    </section>
  )
}

export default Packages


// import React from 'react'
// import Web1 from './assets/Package/Website_Package.jpg' 
// import Web2 from './assets/Package/Website_Package1.jpg' 
// import Logo1 from './assets/Package/logo-packages-1.jpg' 
// import Logo2 from './assets/Package/Logo-Package-2.jpg' 

// const Packeges = () => {
//   return (
//     <>
//     <div 
//     className='w-full bg-blue-500 text-center items-center pt-[15vh] bg-cover'
//     >
//     <div className='border-b-8 w-full pb-6  lg:px-[20vh] px-0'>
//     <h1 className='text-2xl uppercase pb-4 font-serif text-white underline'>Website Services beginner to Advance</h1>
//     <div className='lg:flex cursor-pointer'>
//     <img className='lg:w-[50vw] w-[100vw] h-[78vh] rounded-l-2xl ' src={Web1} alt="" />
//     <img className='lg:w-[25vw]  h-[78vh] rounded-r-2xl' src={Web2} alt="" />
//     </div>
//     </div>
//     {/* Next */}
//     <div className='border-b-8 w-full mt-6  px-[4vh]'>
//     <h1 className='text-2xl uppercase mb-4 font-sans font-semibold text-white border-y-4 
//     w-[32vw] border-blue-900'>logo Services beginner to Advance</h1>
//     <div className='flex cursor-pointer'>
//     <img className='w-[50vw] h-[78vh] rounded-l-2xl ' src={Logo1} alt="" />
//     <img className='w-[50vw] h-[78vh] rounded-r-2xl' src={Logo2} alt="" />
//     </div>
//     </div>
    
    
    
    
    
    
    
    
    
    
    
    
    
//     </div>
//     </>
//   )
// }

// export default Packeges