import React from 'react'
import Img1 from "../../../assets/website_Recuirment/Pictures/Ukasha_HighRes.png"
import Img2 from "../../../assets/website_Recuirment/Pictures/Fahad-removebg.png"
import Img3 from "../../../assets/website_Recuirment/Pictures/Alizeh.png"
import Img4 from "../../../assets/website_Recuirment/Pictures/Saad1.png"
import Img5 from "../../../assets/website_Recuirment/Pictures/Ahmad1.png"
import Img6 from "../../../assets/website_Recuirment/Pictures/Rayyan.png"
import Img7 from "../../../assets/website_Recuirment/Pictures/Shahrukh-removebg.png"
import Img8 from "../../../assets/website_Recuirment/Pictures/Arbad-removebg.png"
import Img9 from "../../../assets/website_Recuirment/Pictures/Bisma2.png"
import Img10 from "../../../assets/website_Recuirment/Pictures/Tayyab.png"
import Folio from './Folio'
 
const SectionThree = () => {

  const OurTeame = [
    {
      id: 'Box1',
      image: Img1,
      text:"Ukasha",
      title:"Founder & Creative Director",
    },
    {
       id: 'Box2',
      image: Img2,
      text:"Fahad",
      title:"Ops Lead & Client Manager",
    },
    {
       id: 'Box3',
      image: Img3,
      text:"Alizeh",
      title:"Social Media Manager",
    },
  
    {
       id: 'Box4',
      image: Img4,
      text:"Saad",
      title:"SEO Specialist",
    },
    {
       id: 'Box5',
      image: Img5,
      text:"Ahmad",
      title:"Senior Visual Designer",
    },
    {
       id: 'Box6',
      image: Img6,
      text:"Rayyan",
      title:"Front-end Developer",
    },
    {
       id: 'Box7',
      image: Img7,
      text:"Shahrukh",
      title:"Graphic Designer",
    },
    {
      id: 'Box8',
      image: Img8,
      text:"Arbab",
      title:"Full-Stack Developer",
    },
    {
    },
    {
      id: 'Box9',
      image: Img9,
      text:"Bisma",
      title:"Content creator & copywriter",
    },
    {
      id: 'Box10',
      image: Img10,
      text:"Tayyab",
      title:"sells head",
    },
    
  ] 

  return (
<section
  className="relative w-full text-center pt-10 lg:pt-12 bg-cover flex flex-col overflow-x-hidden">
  <h1 className="text-black text-center lg:text-5xl text-4xl font-bold font-poppins uppercase">
    Meet our team
  </h1>

  <p className="text-[17px] text-balance capitalize font-roboto text-black pt-5 pb-10">
    Our team is made up of skilled professionals passionate about design, development, <br /> and innovation dedicated to delivering excellence.
  </p>

  {/* Folio Grid */}
  <div className="lg:w-[80vw] lg:ml-[9vw] grid grid-cols-4 gap-4 justify-items-center">
    {OurTeame.slice(0, 8).map((Team) => (
      <Folio
        key={Team.id}
        id={Team.id}
        image={Team.image}
        text={Team.text}
        title={Team.title}
      />
    ))}

    {/* Box9 & Box10 layout */}
    <div className="col-start-2 col-span-2 grid grid-cols-2 gap-12 mb-5">
      {OurTeame.slice(9, 11).map((Team) => (
        <Folio
          key={Team.id}
          id={Team.id}
          image={Team.image}
          text={Team.text}
          title={Team.title}
        />
      ))}
    </div>
  </div>
</section>
  )
};

export default SectionThree