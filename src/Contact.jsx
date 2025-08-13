import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { FaUser, FaEnvelope, FaComment } from 'react-icons/fa'

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  return (
   
<section id="contact" className="bg-gradient-to-r from-blue-500 to-blue-300 py-24 px-6 md:px-20">
  <div className="text-center mb-12" data-aos="fade-down">
    <h2 className="text-5xl font-extrabold font-inter text-blue-900">Let’s Connect</h2>
    <p className="text-gray-100 mt-3 text-xl font-roboto">Got a project in mind? We'd love to hear from you!</p>
  </div>

  <div
    data-aos="zoom-in-up"
    className="max-w-5xl mx-auto bg-white/60 backdrop-blur-xl border border-blue-300 rounded-3xl shadow-2xl p-10"
  >
    <form
      action="https://formsubmit.co/ukashasaife89@gmail.com"
      method="POST"
      className="grid grid-cols-1 md:grid-cols-2 gap-8"
    >
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_ next" value="https://virtunests.com/Thanku" />

      {/* Full Name */}
      <div className="col-span-1">
        <label className="mb-2 text-blue-900 font-semibold flex items-center gap-2">
          <FaUser /> Full Name
        </label>
        <input
          type="text"
          name="name"
          required
          placeholder="John Doe"
          className="w-full px-5 py-3 bg-white/80 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Email */}
      <div className="col-span-1">
        <label className="mb-2 text-blue-900 font-semibold flex items-center gap-2">
          <FaEnvelope /> Email Address
        </label>
        <input
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          className="w-full px-5 py-3 bg-white/80 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Services Selection */}
      <div className="col-span-1 md:col-span-2">
        <label className="mb-2 text-blue-900 font-semibold block">Choose Services</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm text-gray-800">
          {[
            "Marketing",
            "Graphic Designing",
            "Website Development",
            "SEO Service",
            "Product Photography",
            "Software Development",
            "Other",
          ].map((service, index) => (
            <label key={index} className="flex items-center gap-2">
              <input
                type="checkbox"
                name="services[]"
                value={service}
                className="accent-blue-700"
              />
              {service}
            </label>
          ))}
        </div>
      </div>

      {/* Message */}
      <div className="col-span-1 md:col-span-2">
        <label className="mb-2 text-blue-900 font-semibold flex items-center gap-2">
          <FaComment /> Your Message
        </label>
        <textarea
          name="message"
          rows="6"
          required
          placeholder="Write your message here..."
          className="w-full px-5 py-3 bg-white/80 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
        ></textarea>
      </div>

      {/* Submit Button */}
      <div className="md:col-span-2 text-center">
        <button
          type="submit"
          className="mt-3 px-10 py-3 bg-blue-800 text-white text-lg font-semibold rounded-full hover:bg-blue-700 transition-all shadow-lg"
        >
        Send Message
        </button>
      </div>
    </form>
  </div>
</section>
  )
}

export default Contact



// const Contact = () => {
//   return (
//     <div
//     style={{height: "calc(100vh)"}} 
//     className='relative w-full bg-blue-100 text-center items-center pt-48 bg-cover'>
//     Contact</div>
//   )
// }

// export default Contact