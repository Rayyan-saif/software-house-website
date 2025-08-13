import React from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import SEO from "../assets/website_Recuirment/SEO.jpg";

const Search_Engine_Optimization = () => {
  React.useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-gradient-to-b from-white to-blue-100 px-6 md:px-20 py-24">
      <div className="text-center mb-16" data-aos="fade-down">
        <h2 className="text-5xl font-roboto font-bold text-blue-900">Search Engine Optimization (SEO)</h2>
        <p className="mt-4 text-gray-600 text-[15px] max-w-2xl mx-auto">
          Boost your website’s visibility, rank higher on search engines, and attract organic traffic that converts into leads and customers.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div data-aos="fade-right">
          <img src={SEO} alt="SEO Image" className="rounded-3xl shadow-lg" />
        </div>

        <div data-aos="fade-left">
          <h3 className="text-3xl font-bold text-blue-800 mb-4">📈 Why SEO Matters?</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-3 text-lg">
            <li>Appear at the top of Google search results</li>
            <li>Drive consistent & organic traffic 24/7</li>
            <li>Build trust and credibility with users</li>
            <li>Increase brand awareness & conversions</li>
            <li>Reduce long-term marketing costs</li>
          </ul>
        </div>
      </div>

      <div className="mt-20 bg-white p-8 rounded-3xl shadow-xl" data-aos="fade-up">
        <h3 className="text-3xl font-semibold text-blue-900 mb-4">⚙️ Our SEO Services Include</h3>
        <div className="grid md:grid-cols-2 gap-6 text-gray-700 text-base">
          <ul className="list-disc list-inside space-y-2">
            <li>On-Page SEO Optimization</li>
            <li>Keyword Research & Strategy</li>
            <li>Meta Tags, Headings & Image SEO</li>
            <li>Speed & Mobile Optimization</li>
          </ul>
          <ul className="list-disc list-inside space-y-2">
            <li>Technical SEO & Site Health</li>
            <li>Backlink Building</li>
            <li>SEO Audits & Monthly Reports</li>
            <li>Local SEO & Google Maps</li>
          </ul>
        </div>
      </div>

    <div className="mt-12 text-center">
          <a
            href="/Contact"
            className="inline-block bg-blue-700 text-white text-lg font-roboto px-8 py-3 rounded-full shadow-md hover:bg-blue-800 transition"
          >
          Get Free Consultation
          </a>
        </div>
    </section>
  );
};

export default Search_Engine_Optimization;


// import React from 'react'
// const Search_Engine_Optimization = () => {
//   return (
//     <div>Search_Engine_Optimization</div>
//   )
// }

// export default Search_Engine_Optimization