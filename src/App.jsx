// import SoftwareDevelopmentSurvice from "./Survices/SoftwareDevelopmentSurvice";
// import Website from "./Survices/Website";
// import Marketing from "./Survices/Marketing";
// import SEO from "./Survices/SEO";
// import Graphic_Design from "./Survices/Graphic_Design";
// import OtherSurvice from "./Survices/OtherSurvice";
// import MainHome from "./MainHome";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home/Home";
import Aboute from "./Aboute";
import Services from "./Survices/Services";
import Contact from "./Contact";
import Packeges from "./Packages/Packeges";
import Portfolio from "./pages/Portfolio";
import Graphic_pack from "./Packages/Graphic_pack";
import Web_pack from "./Packages/Web_pack";
import Digital_pack from "./Packages/Digital_pack";
import Ecommerce_pack from "./Packages/Ecommerce_pack";
import Website_Designing_Services from "./Survices/Website_Designing_Services";
import Mobile_App_Development from "./Survices/Mobile_App_Development";
import Search_Engine_Optimization from "./Survices/Search_Engine_Optimization";
import Digital_marketing from "./Survices/Digital_marketing";
import ECommerce_Solutions from "./Survices/ECommerce_Solutions";
import WordPress_Development_Services from "./Survices/WordPress_Development_Services";
import Website_Maintenance_Services from "./Survices/Website_Maintenance_Services";
import Figma from "./Survices/Figma";
import Thanku from "./Thanku";
import BlogOne from "./pages/BlogOne";
import BlogTwo from "./pages/BlogTwo";
import BlogThree from "./pages/BlogThree";
import MainBlogs from "./pages/Home/BLOG/MainBlogs";
import BlogFour from "./pages/BlogFour";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Aboute" element={<Aboute/>} />
        <Route path="/Services" element={<Services/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/Packeges" element={<Packeges/>} />
        <Route path="/Graphic_pack" element={<Graphic_pack/>} />
        <Route path="/Web_pack" element={<Web_pack/>} />
        <Route path="/Digital_pack" element={<Digital_pack/>} />
        <Route path="/Ecommerce_pack" element={<Ecommerce_pack/>} />
        <Route path="/Website_Designing_Services" element={<Website_Designing_Services/>} />
        <Route path="/Mobile_App_Development" element={<Mobile_App_Development/>} />
        <Route path="/Search_Engine_Optimization" element={<Search_Engine_Optimization/>} />
        <Route path="/Digital_marketing" element={<Digital_marketing/>} />
        <Route path="/ECommerce_Solutions" element={<ECommerce_Solutions/>} />
        <Route path="/WordPress_Development_Services" element={<WordPress_Development_Services/>} />
        <Route path="/Website_Maintenance_Services" element={<Website_Maintenance_Services/>}/>
        <Route path="/Figma" element={<Figma/>}/>
        <Route path="/Thanku" element={<Thanku/>} />
        <Route path="/MainBlogs" element={<MainBlogs/>} />
        <Route path="/BlogOne" element={<BlogOne/>} />
        <Route path="/BlogTwo" element={<BlogTwo/>} />
        <Route path="/BlogThree" element={<BlogThree/>} />
        <Route path="/BlogFour" element={<BlogFour/>} />

        
        {/*<Route path="/Website" element={<Website />} />
        <Route path="/Marketing" element={<Marketing />} />
        <Route path="/SEO" element={<SEO />} />
        <Route path="/SoftwareDevelopmentSurvice" element={<SoftwareDevelopmentSurvice/>} />
        <Route path="/Graphic_Design" element={<Graphic_Design />} />
        <Route path="/OtherSurvice" element={<OtherSurvice/>} /> */}
        <Route path="/Portfolio" element={<Portfolio/>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;