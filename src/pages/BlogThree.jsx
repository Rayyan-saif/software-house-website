import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import blogImage from "../assets/website_Recuirment/blog 03.jpg"; // Replace with your image path

const BlogThree = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-gradient-to-b from-[#fdfefd] to-blue-400 py-20 px-6 md:px-24">
      <div className="max-w-5xl mx-auto" data-aos="fade-up">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-black font-roboto pt-5 leading-snug text-center mb-4">
        5 Signs Your Business Needs a Website Redesign
        </h1>

        {/* Date + Author */}
        <div className="flex items-center justify-center space-x-4 text-gray-700 text-sm mb-10">
          <span>📅 July 15, 2024</span>
          <span>•</span>
          <span>✍️ By Virtunest Solutions</span>
        </div>

        {/* Image */}
        <div className="lg:flex">
        <div className="overflow-hidden mb-10 lg:w-[40vw] lg:mr-20">
          <img
            src={blogImage}
            alt="UI-UX-Services"
            className="w-full h-[90vh] rounded-3xl object-cover hover:scale-105 transition duration-500"
          />
        </div>

        {/* Content */}
        <div className="text-gray-800 text-lg leading-relaxed space-y-6 font-roboto text-balance lg:w-[60vw]">
          <p>
            Your website is your online storefront. If it looks outdated or feels clunky, you might be losing customers. Here are five clear signs it's time to consider a redesign.
          </p>

          <p>
            1. It's Not Mobile-Friendly <br />
            With over 60% of traffic coming from phones, if your site doesn't work on mobile, you're behind. <br />
            2. Slow Load Time <br />
            Modern users don't wait. A delay of even 2 seconds can increase bounce rates. <br />    
            3. Outdated Design <br />
            Trends evolve. An old design can make your business feel irrelevant. <br />
            4. Poor Navigation <br />
            If users struggle to find info, they'll leave. <br />
            5. Low Conversion Rate <br />
            If you're getting traffic but no leads/sales, your UX might be the problem.

          </p>
          
          <p>
            Website Redesign Services
            We offer website redesign services that focus on UI, speed, and user flow.
          </p>

          <blockquote className="border-l-4 border-blue-700 pl-4 italic text-blue-900 bg-blue-50 py-2 px-4 rounded-xl">
            "Success in {new Date().getFullYear()} is no longer about being online it's about being seen, trusted, and remembered."
          </blockquote>

          <p>
            Business Website Design Near Me
            Looking for business website design near me? Our team builds high-performing, visually appealing websites that convert.
            Want to refresh your online presence? [Let's discuss your site.]
          </p>

        <h1>Need modern, user-friendly design?
        to revamp your digital presence.</h1>
        {/* CTA */}
        <div className="mt-16 text-lg">
          <a
            href="/Contact"
            className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-full font-semibold shadow-md transition mr-10 lg:mr-56"
            >
            Contact us now
          </a>
          <a
           href="/MainBlogs"
            className="hover:text-black border border-blue-500 text-white px-8 py-3 transition"
            >
            ← Go Back
          </a>
        </div>
        </div>
        </div>
      </div>
    </section>
  )
}

export default BlogThree;