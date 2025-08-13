import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import blogImage from "../assets/website_Recuirment/blog 02.jpg"; // Replace with your image path

const BlogTwo = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-gradient-to-b from-[#fdfefd] to-blue-400 py-20 px-6 md:px-24">
      <div className="max-w-5xl mx-auto" data-aos="fade-up">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-black font-roboto pt-5 leading-snug text-center mb-4">
        Logo Design vs. Branding What’s the Real Difference?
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
            Many people think a logo and a brand are the same thing. In reality, they’re not. If you’re launching a business, understanding the difference can help you build a stronger identity.

          </p>

          <p>
            <h1 className="font-semibold">What is Logo Design?</h1>
            A logo is a symbol or text that represents your business. It’s a small part of your entire brand.

          </p>
          
          <p>
            <h1 className="font-semibold">What is Branding?</h1>
            Branding is the full experience people have with your business, from visuals and tone to values and service. It includes: <br />
            Brand colors <br />
            Typography <br />
            Messaging <br />
            Visual style <br />
          </p>

          <p>
            <h1 className="font-semibold">Why Both Matter?</h1>
            Logo attracts Brand retains <br />
            Branding and Marketing Services
            For startups and small businesses, strong branding can set you apart in crowded markets. Our branding and marketing services help you tell a consistent, clear story.
        </p>

        <p>
            Logo Design for Small Business <br />
            Looking for professional logo design for a small business? We create logos that capture your vision and grow with your brand.
        </p>

          <blockquote className="border-l-4 border-blue-700 pl-4 italic text-blue-900 bg-blue-50 py-2 px-4 rounded-xl">
            "Success in {new Date().getFullYear()} is no longer about being online it's about being seen, trusted, and remembered."
          </blockquote>

          <p>
            Logo = First impression. Brand = Long-term identity. You need both.
            Let’s build your brand identity from the ground up. [Reach out today.]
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
  );
};

export default BlogTwo;