import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import blogImage from "../assets/website_Recuirment/blog04.jpg"; // Replace with your image path

const BlogFour = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-gradient-to-b from-[#fdfefd] to-blue-400 py-20 px-6 md:px-24">
      <div className="max-w-5xl mx-auto" data-aos="fade-up">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-black font-roboto pt-5 leading-snug text-center mb-4">
        How Design + Marketing Together Boost Your Online Sales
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
            Design catches the eye. Marketing drives action. When both work together, your brand becomes unstoppable.
          </p>

          <p>
            Why Design Alone Isn't Enough <br />
            Even the best visuals need the right audience. Without marketing, great Design goes unnoticed.
          </p>
          
          <p>
            Website Redesign Services
            We offer website redesign services that focus on UI, speed, and user flow.
          </p>

        <p>
            How Marketing Supports Design <br /> 
            Brings traffic to the designed pages <br />
            Promotes visuals on the right platforms <br />
            Uses data to refine visuals for better results <br />
            Social Media Marketing for Small Brands <br />
        </p>

        <p>
            Our social media marketing for small brands connects eye-catching Design with smart content strategies. <br />
            Complete Online Presence for Small Business <br />
            We help create a complete online presence for small businesses, from websites to posts to ads.
        </p>

          <blockquote className="border-l-4 border-blue-700 pl-4 italic text-blue-900 bg-blue-50 py-2 px-4 rounded-xl">
            "Success in {new Date().getFullYear()} is no longer about being online it's about being seen, trusted, and remembered."
          </blockquote>

          <p>
            UI/UX + Social Media Package
            Want a full visual + engagement package? Ask about our UI/UX + social media package.
            Ready to grow through Design & strategy? [Start with us today.]
          </p>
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

export default BlogFour