import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'
import Logo from '../assets/website_Recuirment/Fotter_logo.png'
import { BiPhone } from 'react-icons/bi';
import { BiMap } from 'react-icons/bi';   // Address icon
import { BiEnvelope } from 'react-icons/bi';  // Gmail/Email icon

const Footer = () => {
  return (
    
    <footer className="text-black pt-16 pb-10 px-6 md:px-20 shadow-inner bg-blue-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* Brand + Description */}
        <div>
          <img className='-mt-32 lg:-ml-6 ' src={Logo} alt="logo" />
          <p className="text-sm font-inter text-gray-300 leading-relaxed lg:w-[25vw] w-full lg:-mt-20 pb-8 -mt-36 lg:text-left text-center">
           We empower businesses with stunning websites, creative designs, and strategic digital solutions that drive visibility and growth.
          </p>
          
          
        </div>

        <div className='flex lg:w-[28vw] lg:mx-20'>
        {/* Links */}
        <div className='pr-20'>
          <h3 className="text-xl font-inter font-semibold text-white mb-4 ">Company</h3>
          <ul className="font-poppins text-gray-400">
            <li><a href="/" className="hover:text-black transition">Home</a></li>
            <li><a href="/aboute" className="hover:text-black transition">About</a></li>
            <li><a href="/services" className="hover:text-black transition">Services</a></li>
            <li><a href="/Packeges" className="hover:text-black transition">Packages</a></li>
            <li><a href="/portfolio" className="hover:text-black transition">Portfolio</a></li>
            <li><a href="/contact" className="hover:text-black transition">Contact</a></li>
          </ul>
        </div>
        {/* Services List */}
        <div>
          <h3 className="text-2xl font-semibold font-inter text-white mb-4">Services</h3>
          <ul className="space-y-2 text-sm font-poppins text-gray-400">
             <li>Web Development</li>
             <li>Mobile APP Development</li>
             <li>Graphic Designing</li>
             <li>Digital Marketing</li>
             <li>E-commerce Solution</li>
             <li>SEO Optimization</li>
             <li>UI/UX Design</li>
          </ul>
        </div>
        </div>

        {/* Social + Contact */}
        <div className='lg:ml-60 w-full'>
          <h3 className="text-lg font-semibold font-inter text-white mb-4">Stay Connected</h3>
          <div className="flex space-x-4 mb-4">
            <a href="https://www.facebook.com/profile.php?id=61569306387156" target='_blank' className="p-2 border border-blue-300 text-blue-300 rounded-full hover:bg-blue-600 hover:text-white transition"><FaFacebook /></a>
            <a href="#" className="p-2 border border-blue-300  text-blue-300 rounded-full hover:bg-blue-600 hover:text-white transition"><FaTwitter /></a>
            <a href="https://www.linkedin.com/company/virtunests-solutions/posts/?feedView=all"
            target='_blank' className="p-2 border  text-blue-300 border-blue-300 rounded-full hover:bg-blue-600 hover:text-white transition"><FaLinkedin /></a>
            <a href="#" className="p-2 border  text-blue-300 border-blue-300 rounded-full hover:bg-blue-600 hover:text-white transition"><FaInstagram /></a>
          </div>
          <p className="text-md flex items-center text-blue-200"><BiPhone className='mr-1'/>+92 324 8188272</p>
          <p className="text-md flex items-center text-blue-200 py-2"><BiEnvelope className='mr-1'/> Info@virtunests.com</p>
          <p className="text-md flex items-center text-blue-200"><BiMap className='mr-1'/>
          Office #, 6 plot No, 6/28 Near Bank</p>
          <p className="w-[300px] text-md flex items-center text-blue-200 pl-5">AL Habib Block 2, Nazmabad Karachi.</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="pt-6 text-center flex justify-center text-sm text-white/60 mt-12 border-t border-blue-200 font-poppins">
        © {new Date().getFullYear()} VirtuNests. Built with 💙 by  
        <a className='underline flex items-center pl-1' target='_blank' href="https://www.linkedin.com/in/rayyan-saifee-80718b337/">Rayyan-Saifee.<FaLinkedin/></a> 
      </div>
    </footer>
    
    // <footer className="bg-gradient-to-r from-blue-300 to-blue-100 text-black py-12 px-6 md:px-20">
    //   <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

    //     {/* Brand */}
    //     <div>
    //       <h2 className="text-2xl font-extrabold mb-4">VirtuaNest</h2>
    //       <p className="text-sm text-gray-500">
    //         Building modern web, graphic, and digital solutions that elevate brands.
    //       </p>
    //     </div>

    //     {/* Quick Links */}
    //     <div>
    //       <h3 className="font-bold text-lg font-serif mb-3">Quick Links</h3>
    //       <ul className="space-y-2 text-sm font-mono text-blue-700">
    //         <li><a href="/home" className="hover:text-white">Home</a></li>
    //         <li><a href="/Packeges" className="hover:text-white">Packages</a></li>
    //         <li><a href="/contact" className="hover:text-white">Contact</a></li>
    //         <li><a href="/portfolio" className="hover:text-white">Portfolio</a></li>
    //       </ul>
    //     </div>

    //     {/* Services */}
    //     <div>
    //       <h3 className="font-bold text-lg font-serif mb-3">Our Services</h3>
    //       <ul className="space-y-2 text-sm font-mono text-blue-700">
    //         <li>Web Development</li>
    //         <li>Mobile APP Development</li>
    //         <li>Graphic Designing</li>
    //         <li>Digital Marketing</li>
    //         <li>E-commerce Solution</li>
    //         <li>SEO Optimization</li>
    //         <li>UI/UX Design</li>
    //       </ul>
    //     </div>

    //     {/* Social Media */}
    //     <div>
    //       <h3 className="font-bold text-lg mb-3">Follow Us</h3>
    //       <div className="flex space-x-4 text-xl">
    //         <a href="#" className="hover:text-blue-300"><FaFacebook /></a>
    //         <a href="#" className="hover:text-pink-400"><FaInstagram /></a>
    //         <a href="#" className="hover:text-blue-400"><FaLinkedin /></a>
    //         <a href="#" className="hover:text-cyan-300"><FaTwitter /></a>
    //       </div>
    //     </div>
    //   </div>

    //   <div className="mt-12 border-t border-blue-400 pt-4 text-center text-sm text-gray-300">
    //     © {new Date().getFullYear()} VirtuaNest Solutions. All rights reserved.
    //   </div>
    // </footer>
  )
}

export default Footer
