import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Website_Designing_Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  return (
    <div className="bg-gradient-to-b from-white to-blue-100 min-h-screen py-24 px-6 md:px-20">
      <div data-aos="fade-down" className="text-center mb-12">
        <h1 className="text-5xl font-inter font-bold text-blue-700 mb-4">
          Website Designing Services
        </h1>
        <p className="text-gray-600 text-lg font-inter max-w-3xl mx-auto">
          Your website is the first impression of your business. Let us make it <br/> impactful, responsive, and user-friendly.
        </p>
      </div>

      <div data-aos="fade-up" className="max-w-6xl mx-auto bg-black/80 p-10 rounded-3xl shadow-2xl">
        <h2 className="text-3xl font-semibold font-poppins text-blue-500 mb-6">What We Offer</h2>
        <ul className="list-disc font-roboto list-inside text-gray-300 text-lg space-y-3">
          <li>Custom Website Design Tailored to Your Brand Identity</li>
          <li>Mobile Responsive Layouts for All Screen Sizes</li>
          <li>Fast Loading Speeds with Optimized Performance</li>
          <li>User Experience (UX) and UI Design Excellence</li>
          <li>SEO-Friendly Structure for Better Ranking</li>
          <li>Interactive & Modern UI Elements</li>
          <li>Full Integration with CMS or Admin Panel</li>
          <li>Secure Code with Proper Error Handling</li>
          <li>Conversion-Focused Design to Get You More Leads</li>
        </ul>

        <div className="mt-10 text-gray-300 text-lg leading-relaxed">
          <p className="mb-4">
            At <strong className='text-blue-500'>VirtuNests Solutions</strong>, we believe your website should not just look good – it should convert visitors into customers. Whether you’re a startup, a growing business, or an established brand, our creative website designs will set you apart from the competition.
          </p>
          <p className="mb-4">
            We understand that each business is unique. That’s why we don’t use templates. We build every website from scratch, keeping your goals and target audience in mind.
          </p>
          <p>
            Partner with us to bring your digital vision to life. Let’s make your website a growth engine for your business!
          </p>
        </div>

        <div className="mt-12 text-center">
          <a
            href="/Contact"
            className="inline-block bg-blue-700 text-white text-lg font-light px-8 py-3 rounded-full shadow-md hover:bg-blue-800 transition font-inter"
          >
          Get Free Consultation
          </a>
        </div>
      </div>
    </div>
  )
}

export default Website_Designing_Services
