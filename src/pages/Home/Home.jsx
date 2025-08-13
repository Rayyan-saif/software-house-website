import SectionTwo from "./Section2/SectionTwo"
import SectionThree from "./Section3/SectionThree"
import Section_one from "./Section1/Section_one"
import WhyChoose from "./WhyChooseUs/WhyChoose"
import Clients from "./OurClients/Clients"
import Testimonial from "./Testimonial/Testimonial"
import OurProcess from "./Process/OurProcess"
import Services from "../../Survices/Services"
import OurTeam from "./Team/OurTeam"
import MarketingSolution from "./MarketingSolution"
import MainBlogs from "./BLOG/MainBlogs"

const Home = () => {
  return (
    <> 
    <main>
    <Section_one/>
    <Clients/>
    <OurProcess/>
    <MarketingSolution/>
    <Services/>
    <WhyChoose/>
    <SectionThree/>
    <MainBlogs/>
    {/*
    <OurTeam/>
    <Testimonial/>
    <SectionTwo/>
     */}
    </main>
    </>
  )
}

export default Home