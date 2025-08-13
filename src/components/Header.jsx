import { Link , NavLink } from "react-router-dom";
import { useState } from 'react';
import logo from '../assets/website_Recuirment/logo.png';
import { HiMenu } from "react-icons/hi";
import { IoClose } from "react-icons/io5";


const Header = () => {
  const [menu, setMenu] = useState(false)

  return (
    <div>
      <header>
      <nav className="absolute w-full h-20 flex items-center md:justify-between justify-around 
      lg:z-50 px-6 font-poppins"
      data-aos="fade-down" 
      data-aos-delay={100}
      >
        
        {/* Logo */}
        <Link 
        to="/" 
        className="logo w-40  lg:w-48 md:w-36  cursor-pointer">
          <img src={logo} alt="Logo" />
        </Link>
        
        {/* NavLinks */}
        <div>
          <ul className='capitalize gap-5 hidden md:flex lg:text-[15px] xl:flex text-[10px] cursor-pointer font-semibold bg-blue-100 rounded-full h-9  justify-center items-center'>
          {/*         
            <NavLink 
            to="/Home" 
            className={({isActive}) => `${isActive ? "font-bold" : "text-white"}
            relative inline-block text-white
            after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:w-0 after:h-[1px] after:bg-white after:transition-all after:duration-300 after:ease-in-out
            hover:after:w-full hover:after:left-0`}>Home</NavLink> */}
            
            <NavLink
            to="/" 
             className={({isActive}) => `${isActive ? "text-white bg-blue-500 w-20 h-9 flex items-center justify-center rounded-full" : "text-gray-600 pl-5 "}`}>Home</NavLink>
            
            <NavLink
            to="/Aboute" 
             className={({isActive}) => `${isActive ? "text-white bg-blue-500 px-5 h-9 flex items-center justify-center rounded-full" : "text-gray-600"}`}>About-Us</NavLink>
            
<li className="relative group">
  <span className="flex items-center gap-1 cursor-pointer text-gray-600 hover:font-semibold">
    Services
    <svg
      className="w-6 h-6 pt-1 transition-transform duration-300 group-hover:rotate-180"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.19l3.71-3.96a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
    </svg>
  </span>

  {/* Dropdown menu */}
  <ul className="absolute font-roboto hidden group-hover:block bg-white shadow-lg text-gray-700 mt-1 rounded-md z-50 min-w-[280px] text-[15px]">
    <li>
      <Link to="/Website_Designing_Services" className="text-[15px] block px-4 py-2 hover:bg-blue-500 hover:text-white ">
        Website Designing Services
      </Link>
    </li>
    <li>
      <Link to="/Mobile_App_Development" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
       Mobile App Development Services
      </Link>
    </li>
    <li>
      <Link to="/Search_Engine_Optimization" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      Search Engine Optimization
      </Link>
    </li>
    <li>
      <Link to="/Digital_marketing" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      Digital Marketing
      </Link>
    </li>
    <li>
      <Link to="ECommerce_Solutions" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      E-Commerce Solutions
      </Link>
    </li>
    <li>
      <Link to="/WordPress_Development_Services" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      WordPress Web Development Services
      </Link>
    </li>
    <li>
      <Link to="/Website_Maintenance_Services" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      Website Maintenance Services
      </Link>
    </li>
    <li>
      <Link to="/Figma" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      UI/UX Design
      </Link>
    </li>
  </ul>
</li>
            
            <NavLink 
            to="/MainBlogs"
             className={({isActive}) => `${isActive ? "text-white bg-blue-500 px-6 h-9 flex items-center justify-center rounded-full" : "text-gray-600"}`}>
            Blogs</NavLink>

            
            <NavLink 
            to="/Packeges" 
             className={({isActive}) => `${isActive ? "text-white bg-blue-500 px-5 h-9 flex items-center justify-center rounded-full" : "text-gray-600"}`}>
            Packages</NavLink>
            
            <NavLink 
            to="/Contact" 
             className={({isActive}) => `${isActive ? "text-white bg-blue-500 px-5 h-9 flex items-center justify-center rounded-full" : "text-gray-600 pr-5"}`}>
            Contact</NavLink>
            
            {/* <NavLink 
            to="/Graphic_Design" 
            className={({isActive}) => `hover:border-b-2 ${isActive ? "border-b-2 text-blue-700 border-blue-700" : "text-black"} hover:text-blue-700 hover:border-blue-700 `}>
            Graphic Design</NavLink>
            
            <NavLink 
            to="/OtherSurvice" 
             className={({isActive}) => `hover:border-b-2 ${isActive ? "border-b-2 text-blue-700 border-blue-700" : "text-black "} hover:text-blue-700 hover:border-blue-700 `}>
            Other Survices</NavLink> */}
          </ul>
        </div>
        
        {/* portfolio */}
        <Link
        to="/Portfolio"
        className={` bg-blue-800 px-6 py-2 rounded-full text-white font-bold lg:flex md:flex lg:text-[15px] 
        md:text-[9px] hover:font-serif sm:animate-none transition duration-300 font-inter`}>
          <button>Portfolio</button>
        </Link>
        
        {/* Menu */}
        <div 
        onClick={() => setMenu(true)}
        className='lg:hidden md:hidden sm:flex pr-5 text-2xl'>
          <HiMenu/>
        </div>
      </nav>
      
      {/* Sidebar - Small Screen Menu */}
      <div 
      style={{height:"calc(100vh)"}}
      className={`fixed top-0 right-0 pt-1 w-64 bg-black bg-opacity-80 shadow-lg transform transition-transform duration-300 z-50  ${menu ? "translate-x-0" : "translate-x-full"}`}>
        
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <IoClose 
            className="text-3xl cursor-pointer text-blue-900 font-bold "
            onClick={() => setMenu(false)} 
          />
        </div>

        {/* Sidebar Links */}
        <ul className="flex flex-col gap-8 p-6 font-semibold text-xl uppercase text-white">
          
          <Link to="/" className="cursor-pointer border-b-4 border-blue-900  -tracking-tighter">Home</Link>
          
          <Link to="/Aboute" className="cursor-pointer border-b-4 border-blue-900  -tracking-tighter">Aboute</Link>
          
<li className="relative group border-b-4 border-blue-900 ">
  <span className="flex items-center gap-1 cursor-pointer text-white hover:font-semibold">
    Services
    <svg
      className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.19l3.71-3.96a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
    </svg>
  </span>

  {/* Dropdown menu */}
  <ul className="absolute hidden group-hover:block bg-white shadow-lg text-black rounded-md z-50 min-w-[230px] text-[15px]">
    <li>
      <Link to="/services/Website_Designing_Services" className="text-[15px] block px-4 py-2 hover:bg-blue-500 hover:text-white ">
        Website Designing Services
      </Link>
    </li>
    <li>
      <Link to="/services/Mobile_App_Development_Company" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
       Mobile App Development Company
      </Link>
    </li>
    <li>
      <Link to="/services/Search_Engine_Optimization" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      Search Engine Optimization
      </Link>
    </li>
    <li>
      <Link to="/services/digital-marketing" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      Digital Marketing
      </Link>
    </li>
    <li>
      <Link to="/services/E-Commerce_Solutions" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      E-Commerce Solutions
      </Link>
    </li>
    <li>
      <Link to="/services/WordPress_Development_Services" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      WordPress Web Development Services
      </Link>
    </li>
    <li>
      <Link to="/services/Website_Maintenance_Services" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      Website Maintenance Services
      </Link>
    </li>
    <li>
      <Link to="/services/ UI/UX_Design" className="block px-4 py-2 hover:bg-blue-500 hover:text-white">
      UI/UX Design
      </Link>
    </li>
  </ul>
</li>
          
          <Link to="/Contact" className="cursor-pointer border-b-4 border-blue-900  -tracking-tighter">Contact</Link>

           <Link 
            to="/Packeges" 
             className="cursor-pointer border-b-4 border-blue-900 -tracking-tighter">
            Packages</Link>
           
           <Link 
            to="/MainBlogs" 
             className="cursor-pointer border-b-4 border-blue-900 -tracking-tighter">
            Blogs</Link>
          
          {/* <Link to="/Graphic_Design" className="cursor-pointer border-b-2 border-blue-500  -tracking-tighter">
            graphic design</Link>
          
          <Link to="/OtherSurvices" className="cursor-pointer border-b-2 border-blue-500  -tracking-tighter">
           other services</Link> */}
    
        </ul>
      </div>
      </header>
    </div>
  )
}

export default Header;