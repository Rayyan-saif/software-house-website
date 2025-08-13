import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Import logos
import Toyota_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo1.jpg';
import Khaadi_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo2.jpg';
import Saffron_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo3.png';
import Barrys_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo4.png';
import GFS_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo5.png';
import Dilpasnd_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo6.png';
import PizzaWay_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo7.png';
import SAM_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo8.png';
import MahRose_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo9.png';
import Pizza_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo10.png';
import Abboot_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo11.png';
import Arko_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo12.png';

import Ali_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo13.png';
import Kababjee_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo14.png';
import PSO_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo15.png';
import LuckyOne_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo16.png';
import Asre_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo17.png';
import Atrium_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo18.png';
import Broadway_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo19.png';
import Sama_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo20.png';
import Gentec_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo21.png';
import Netsome_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo22.png';
import TheEdu_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo23.jpg';
import House_logo from '../../../assets/website_Recuirment/ClientsLogo/ClientLogo24.png';

const Clients0_12 = [
  Barrys_logo, Khaadi_logo, Saffron_logo, GFS_logo, Toyota_logo, Dilpasnd_logo,
  PizzaWay_logo, SAM_logo, MahRose_logo, Pizza_logo, Abboot_logo, Arko_logo,
];

const Clients12_24 = [
  Ali_logo, Kababjee_logo, PSO_logo, LuckyOne_logo, Asre_logo, Atrium_logo,
  Broadway_logo, Sama_logo, Gentec_logo, Netsome_logo, TheEdu_logo, House_logo
];

const Clients = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="w-full text-center h-auto bg-white py-20">
      {/* Logos Section */}
      <div className="overflow-hidden w-[95vw] cursor-pointer mx-auto rounded-3xl bg-blue-700 py-5 space-y-6"
      data-aos="fade-up"
      >
        {/* Row 1 */}
        <div className="flex w-max animate-slide whitespace-nowrap gap-4 px-4 hover:[animation-play-state:paused]">
          {[...Clients0_12, ...Clients0_12].map((img, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-44 h-24 lg:h-28 bg-white p-3 rounded-lg shadow-md"
            >
              <img src={img} alt={`Client ${index}`} className="w-full h-full object-contain" />
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex w-max animate-slideTwo whitespace-nowrap gap-4 px-4 hover:[animation-play-state:paused]">
          {[...Clients12_24, ...Clients12_24].map((img, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-44 h-24 lg:h-28 bg-white p-3 rounded-lg shadow-md"
            >
              <img src={img} alt={`Client ${index}`} className="w-full h-full object-contain" />
            </div>
          ))}
        </div>
      </div>

      {/* Text Content */}
      <div className="py-20" data-aos="fade-up"  data-aos-delay={300}>
        <h1 className="text-black text-5xl md:text-6xl font-inter leading-tight">
          Your Trusted Partner in Digital Transformation Driving Business Success
        </h1>
        <p className="text-gray-500 font-poppins text-lg pt-4">
          Our proven strategies and expert team have consistently delivered impactful results, <br />
          helping businesses thrive in the ever-evolving digital landscape.
        </p>
      </div>
      <div className="grid grid-cols-4 gap-6 px-32">
          <div className="bg-blue-100 rounded-lg shadow-lg p-6 text-center border-t-4 border-blue-700">
            <h3 className="text-3xl font-bold text-black/80 font-inter">3+ Years</h3>
            <p className="text-gray-700 mt-1 text-md">Experience</p>
          </div>
          <div className="bg-blue-100 rounded-lg shadow-md p-6 text-center border-t-4 border-blue-700">
            <h3 className="text-3xl font-bold text-black/80 font-inter">183 Projects</h3>
            <p className="text-gray-700 mt-1 text-md">Delivered</p>
          </div>
          <div className="bg-blue-100 rounded-lg shadow-md p-6 text-center border-t-4 border-blue-700">
            <h3 className="text-3xl font-bold text-black/80 font-inter">25+ Clients</h3>
            <p className="text-gray-700 mt-1 text-md">Project Process</p>
          </div>
          <div className="bg-blue-100 rounded-lg shadow-md p-6 text-center border-t-4 border-blue-700">
            <h3 className="text-3xl font-bold text-black/80 font-inter">95%</h3>
            <p className="text-gray-700 mt-1 text-md">Client Retention</p>
          </div>
        </div>
    </div>
  );
};

export default Clients;

