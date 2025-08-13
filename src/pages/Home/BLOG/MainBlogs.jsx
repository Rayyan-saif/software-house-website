import React, { useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Blogs from './Blogs';
import blog1 from '../../../assets/website_Recuirment/UI-UX-Services.png';
import blog2 from '../../../assets/website_Recuirment/blog 02.jpg';
import blog3 from '../../../assets/website_Recuirment/blog 03.jpg';
import Blog4 from '../../../assets/website_Recuirment/Blog04.jpg';

const blogs = [
  {
    id: 'BlogOne',
    image: blog1,
    title: 'Why Great UI/UX Design is the Backbone of Any Successful Website',
    description:
      'In today’s digital world, your website is often the first impression of your brand. A clean, functional, and intuitive design can be the difference between a new customer and a lost opportunity. This is where great UI/UX design becomes essential.',
  },
  {
    id: 'BlogTwo',
    image: blog2,
    title: 'Logo Design vs. Branding What’s the Real Difference?',
    description:
      'Many people think a logo and a brand are the same thing. In reality, they’re not. If you’re launching a business, understanding the difference can help you build a stronger identity.',
  },
  {
    id: 'BlogThree',
    image: blog3,
    title: '5 Signs Your Business Needs a Website Redesign',
    description:
      "Your website is your online storefront. If it looks outdated or feels clunky, you might be losing customers. Here are five clear signs it's time to consider a redesign.",
  },
  {
    id: 'BlogFour',
    image: Blog4,
    title: 'How Design + Marketing Together Boost Your Online Sales',
    description:
      'Design catches the eye. Marketing drives action. When both work together, your brand becomes unstoppable.',
  },
];

const MainBlogs = () => {
      React.useEffect(() => {
        AOS.init({ duration: 1000, once: true })
      }, [])
  return (
    <section className="py-20 px-6 md:px-10">
      <h2 className="text-4xl font-bold font-poppins uppercase text-black mt-4 mb-10 text-center" data-aos="fade-up">
        Explore Our Blogs</h2>

      <div className="grid md:grid-cols-4 gap-4">
        {blogs.map((blog) => (
          <Blogs
            key={blog.id}
            id={blog.id}
            image={blog.image}
            title={blog.title}
            description={blog.description}
          />
        ))}
      </div>
    </section>
  );
};

export default MainBlogs;
