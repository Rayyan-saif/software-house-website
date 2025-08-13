import React from 'react';

const testimonials = [
  {
    text: "VirtuNests helped us launch on time with great quality. We saw a huge difference in performance and engagement.",
    company: "Techify Solutions",
    position: "CEO"
  },
  {
    text: "Their UI/UX team nailed our vision perfectly. Our app downloads doubled in just 2 months!",
    company: "AppNest Inc.",
    position: "Product Manager"
  },
  {
    text: "Professional, responsive, and creative they transformed our online presence beautifully.",
    company: "The Style Studio",
    position: "Marketing Director"
  },
  {
    text: "Working with VirtuNests felt like working with an in-house team. Highly recommended!",
    company: "FinCore Group",
    position: "CTO"
  },
  {
    text: "We finally found a team that understands branding and user experience deeply.",
    company: "Purely Organic",
    position: "Founder"
  },
  {
    text: "From idea to execution, their team guided us with insights that drove real results.",
    company: "ByteBloom",
    position: "Operations Head"
  }
];

const Testimonial = () => {
  return (
    <div className="w-full text-center pt-12 h-auto lg:py-20">
      <h2 className="text-4xl font-bold font-inter text-center text-black-900">What Our Clients Say</h2>
      <div className="py-10 px-4 cursor-pointer" data-aos="fade-up">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-3xl shadow-xl hover:shadow-blue-300 transition duration-300 bg-white"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <p className="text-gray-700 font-inter italic mb-4">"{item.text}"</p>
              <div className="font-semibold font-roboto text-blue-900">{item.company}</div>
              <div className="text-sm font-inter text-gray-600">{item.position}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonial;