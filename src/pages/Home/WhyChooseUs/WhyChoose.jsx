import React, { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Girl from "../../../assets/website_Recuirment/MainRight2.jpeg"
import { FaUserTie, FaCogs, FaDollarSign, FaClock, FaSmile, FaHeadset } from 'react-icons/fa';

const WhyChoose = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const features = [
    {
      title: "Expert Team",
      desc: "Skilled experts in design, development & strategy delivering with precision and creativity.",
      icon: <FaUserTie className="text-blue-700 text-3xl" />,
    },
    {
      title: "Custom Solutions",
      desc: "We craft custom solutions tailored to your unique business goals.",
      icon: <FaCogs className="text-blue-700 text-3xl" />,
    },
    {
      title: "24/7 Support",
      desc: "Day or night, our support team is ready when you need us.",
      icon: <FaHeadset className="text-blue-700 text-3xl" />,
    },
    {
      title: "On-Time Delivery",
      desc: "We deliver on time every time with zero compromise on quality.",
      icon: <FaClock className="text-blue-700 text-3xl"  />,
    },
    {
      title: "Client-Centric",
      desc: "Your satisfaction is our priority — we deliver with precision.",
      icon: <FaSmile className="text-blue-700 text-3xl" />,
    },
    {
      title: "Affordable Pricing",
      desc: "Premium services at competitive prices transparent, affordable, and high-quality",
      icon: <FaDollarSign className="text-blue-700 text-3xl" />,
    },
  ];

  return (
    <section className="bg-white py-10 px-6 md:px-12" id="whyus">

      <div className="w-full max-w-6xl mx-auto flex flex-col items-center gap-10">

      <h1 className='text-4xl font-bold font-poppins uppercase pb-5'>Your Success, Our Mission</h1>

        {/* Middle Section */}
        <div className="w-full flex justify-between items-center gap-6 flex-wrap md:flex-nowrap">
          {/* Left 2 Cards */}
          <div className="flex flex-col lg:pl-0 pl-8 gap-8" data-aos="fade-right">
            <FeatureCard {...features[0]} />
            <FeatureCard {...features[1]} />
            <FeatureCard {...features[3]} />
          </div>

          {/* Center Image */}
          <div
            className="w-60 h-[78vh] rounded-full overflow-hidden lg:ml-0 ml-16 shadow-2xl shadow-black flex-shrink-0 cursor-pointer"
            data-aos="zoom-in"
          >
            <img
              src={Girl}
              alt="center-img"
              className="w-full h-full object-cover hover:scale-105"
            />
          </div>

          {/* Right 2 Cards */}
          <div className="flex flex-col gap-10 lg:pl-0 pl-8"  data-aos="fade-up">
            <FeatureCard {...features[5]} /> 
            <FeatureCard {...features[2]} />
            <FeatureCard {...features[4]} />
          </div>
        </div>
      </div>
    </section>
  );
};

// 🔁 Reusable Card Component
const FeatureCard = ({ title, desc, icon}) => (
  <div className="flex flex-col text-center items-center max-w-xs text-black 
  bg-blue-200 rounded-2xl p-2">
    <div className={`w-12 h-12 flex items-center justify-center`}>
      {icon}
    </div>
    <div>
      <h3 className="text-md font-bold font-inter capitalize">{title}</h3>
      <p className="text-sm text-gray-700 font-poppins">{desc}</p>
    </div>
  </div>
);

export default WhyChoose;


// import React, { useEffect } from 'react'
// import AOS from 'aos'
// import 'aos/dist/aos.css'
// 
// import { FaUserTie, FaCogs, FaDollarSign, FaClock, FaSmile, FaHeadset } from 'react-icons/fa';

// const WhyChoose = () => {
//   useEffect(() => {
//     AOS.init({ duration: 800, once: true })
//   }, [])

// const features = [
//   {
//     icon: <FaUserTie className="text-4xl text-blue-600 mb-2" />,
//     title: "Expert Team",
//     desc: "Skilled experts in design, development & strategy delivering with precision and creativity.",
//   },
//   {
//     icon: <FaCogs className="text-4xl text-blue-600 mb-2" />,
//     title: "Custom Solutions",
//     desc: "We craft custom solutions tailored to your unique goals, business needs, and audience no one size fits all.",
//   },
//   {
//     icon: <FaDollarSign className="text-4xl text-blue-600 mb-2" />,
//     title: "Affordable Pricing",
//     desc: "Premium services at competitive prices transparent, affordable, and high-quality",
//   },
//   {
//     icon: <FaClock className="text-4xl text-blue-600 mb-2" />,
//     title: "On-Time Delivery",
//     desc: "We deliver on time every time with zero compromise on quality.",
//   },
//   {
//     icon: <FaSmile className="text-4xl text-blue-600 mb-2" />,
//     title: "Client-Centric",
//     desc: "Your satisfaction is our priority we listen, adapt, and deliver your vision with precision.",
//   },
//   {
//     icon: <FaHeadset className="text-4xl text-blue-600 mb-2" />,
//     title: "24/7 Support",
//     desc: "Day or night, our support team is ready when you need us.",
//   },
// ]


//   return (
//     <section className="py-16 px-6 md:px-12" id="whyus" data-aos="fade-up">
//       <h2 className="text-3xl md:text-4xl font-bold text-center text-black font-serif mb-10">
//         Why Choose Us
//       </h2>

//       <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-3 gap-6 cursor-pointer">
//         {features.map((item, index) => (
//           <div
//             key={index}
//             className="w-40 h-56 bg-blue-50 border border-blue-200 transform rotate-45 shadow hover:shadow-lg transition duration-300 flex flex-col justify-center items-center"
//             data-aos="fade-up"
//             data-aos-delay={index * 100}
//           >
//             <div className="flex justify-center">{item.icon}</div>
//             <h3 className="text-xl font-semibold text-blue-900 mb-2 font-roboto text-center">{item.title}</h3>
//             <p className="text-gray-700 font-inter text-sm text-center">{item.desc}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default WhyChoose