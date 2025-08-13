import React, { useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

import Web1 from '../assets/website_Recuirment/Web1.png'
import Web2 from '../assets/website_Recuirment/Web2.jpg'
import Web3 from '../assets/website_Recuirment/Web3.png'
import Web4 from '../assets/website_Recuirment/Web4.jpg'
import Web5 from '../assets/website_Recuirment/Web5.jpg'
import Web6 from '../assets/website_Recuirment/Web6.png'
import Web7 from '../assets/website_Recuirment/Web7.jpg'
import Web8 from '../assets/website_Recuirment/Web8.jpeg'
import Web9 from '../assets/website_Recuirment/Web9.png'


import App1 from  '../assets/website_Recuirment/App1.jpg'
import App2 from '../assets/website_Recuirment/App2.jpg'
import App3 from '../assets/website_Recuirment/App4.jpg'


import Graphic1 from '../assets/website_Recuirment/Food-Social-Banner.jpg'
import Graphic2 from '../assets/website_Recuirment/final-logo-SB.png'
import Graphic3 from '../assets/website_Recuirment/Chill_logo.jpg'
import Graphic4 from '../assets/website_Recuirment/Cool_Logo.jpg'
import Graphic5 from '../assets/website_Recuirment/Logo beef.jpg'
import Graphic6 from '../assets/website_Recuirment/Party-post.jpg'
import Graphic7 from '../assets/website_Recuirment/Post2.jpg'
import Graphic8 from '../assets/website_Recuirment/Post3.jpg'
import Graphic9 from '../assets/website_Recuirment/Post4.jpg'
import Graphic10 from '../assets/website_Recuirment/Post_1.jpg'
import Graphic11 from '../assets/website_Recuirment/Post01.jpg'
import Graphic12 from '../assets/website_Recuirment/Post02.jpg'
import Graphic13 from '../assets/website_Recuirment/Black and Red Modern Food Menu1.jpg'
import Graphic14 from '../assets/website_Recuirment/Black and Red Modern Food Menu.jpg'
import Graphic15 from '../assets/website_Recuirment/Premium-home.jpg'
import Graphic16 from '../assets/website_Recuirment/Snakeeyes insurance-01.jpg'
import Graphic17 from '../assets/website_Recuirment/Snakeeyes insurance-02.jpg'
import Graphic18 from '../assets/website_Recuirment/Stay High Mobile.jpg'
import Graphic19 from '../assets/website_Recuirment/Stay High Mobile2.jpg'
import Graphic20 from '../assets/website_Recuirment/Truck logic.jpg'
import Graphic21 from '../assets/website_Recuirment/T-Shirt-Design.jpg'
import Graphic22 from '../assets/website_Recuirment/revox.jpeg'
import Graphic23 from '../assets/website_Recuirment/revox2.jpeg'
import Graphic24 from '../assets/website_Recuirment/Wedding.jpeg'
import Graphic25 from '../assets/website_Recuirment/cal.jpeg'
import Graphic26 from '../assets/website_Recuirment/Greenscape.jpg'
import Graphic27 from '../assets/website_Recuirment/gym.jpg'
import Graphic28 from '../assets/website_Recuirment/LCD.jpg'
import Graphic29 from '../assets/website_Recuirment/behancefd-01.jpg'
import Graphic30 from '../assets/website_Recuirment/4-pic.jpg'
import Graphic31 from '../assets/website_Recuirment/04.jpg'

const Portfolio = () => {
  const [active, setActive] = useState('Web')

  const portfolioData = {
    Web: [Web1, Web2, Web3, Web4, Web5, Web6, Web7, Web8, Web9],
    App: [App1, App2, App3,],
    Graphic: [Graphic1, Graphic2 , Graphic3 , Graphic4 , Graphic5 , Graphic6 , Graphic7 , Graphic8 , Graphic9 , Graphic10 , Graphic11 , Graphic12, Graphic13, Graphic14, Graphic15, Graphic16, Graphic17, Graphic18, Graphic19, Graphic20, Graphic21, Graphic22, Graphic23, Graphic24, Graphic25, Graphic26, Graphic27, Graphic28 , Graphic29, Graphic30, Graphic31],
  }

  React.useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  return (
    <section className="py-24 px-6 md:px-20 bg-gradient-to-br from-blue-100 to-white" id="portfolio">
      <div className="text-center mb-12" data-aos="fade-up">
        <h2 className="text-4xl font-bold font-poppins uppercase text-black">Our Portfolio</h2>
        <p className="text-gray-700 text-xl mt-2 font-mono">Explore our recent work by category</p>
      </div>

      <div className="flex justify-center space-x-6 mb-10">
        {['Web', 'App', 'Graphic'].map(category => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={`px-6 py-2 rounded-full text-lg font-semibold transition ${
              active === category
                ? 'bg-blue-800 text-white'
                : 'bg-blue-200 text-blue-800 hover:bg-blue-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto" data-aos="zoom-in">
        {portfolioData[active].map((img, index) => (
          <div key={index} className="overflow-hidden rounded-xl shadow-lg">
            <img
              src={img}
              alt={`Project ${index + 1}`}
              className="w-full h-96  object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Portfolio
