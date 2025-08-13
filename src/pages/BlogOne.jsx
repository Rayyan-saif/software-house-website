import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import blogImage from "../assets/website_Recuirment/UI-UX.png"; // Replace with your image path

const BlogOne = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-gradient-to-b from-[#fdfefd] to-blue-400 py-20 px-6 md:px-24">
      <div className="max-w-5xl mx-auto" data-aos="fade-up">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-black font-roboto pt-5 leading-snug text-center mb-4">
          Why Great UI/UX Design is the Backbone of Any Successful Website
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
            In today’s digital world, your website is often the first impression of your brand. A clean, functional, and intuitive design can be the difference between a new customer and a lost opportunity. This is where great UI/UX design becomes essential.
          </p>

          <p>
            <h1 className="font-semibold">What is UI/UX Design?</h1>
            UI (User Interface): The visual layout of elements on a website or app.
            UX (User Experience): How a user feels while interacting with your digital product.
            <br />
            When combined, they create a seamless experience that not only keeps users engaged but also drives results, making your audience more intrigued about the potential benefits.

          </p>
          
          <p>
            <h1 className="font-semibold">Why UI/UX Matters for Your Business</h1>
            First Impressions Count: Visitors judge your business within seconds based on how your site looks and feels.
            <br />
            Boosts Conversions: A smooth user journey leads to more actions-signups, purchases, inquiries.
            <br />
            Improves SEO: A well-designed website with good UX keeps users on the page longer, reducing bounce rate.

          </p>

          <p>
            <h1 className="font-semibold">UI/UX Design for Businesses</h1>
            UI/UX design isn’t just a luxury it’s a business need. Companies that invest in UI/UX design for businesses often see higher customer satisfaction and loyalty, which can significantly impact their bottom line.
          </p>

          <blockquote className="border-l-4 border-blue-700 pl-4 italic text-blue-900 bg-blue-50 py-2 px-4 rounded-xl">
            "Success in {new Date().getFullYear()} is no longer about being online it's about being seen, trusted, and remembered."
          </blockquote>

          <p>
            Remember, investing in affordable UI/UX design services today can pay off in long-term success, making it a crucial aspect of your digital strategy.
          </p>

        <h1>Need modern, user-friendly design?
        to revamp your digital presence.</h1>
        {/* CTA */}
        <div className="mt-16 text-lg">
          <a
            href="/Contact"
            className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-full font-semibold transition mr-8 lg:mr-36"
            >
            Contact us now
          </a>
          <a
            href="/MainBlogs"
            className="hover:text-black text-white px-8 py-3 border border-blue-500 rounded transition"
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

export default BlogOne;
