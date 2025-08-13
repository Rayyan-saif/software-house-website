import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const Thanku = () => {
  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center px-6">
      <div className="bg-white/80 backdrop-blur-xl border border-blue-200 rounded-3xl shadow-xl p-10 max-w-xl w-full text-center">
        <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
        <h2 className="text-4xl font-bold text-blue-900 mb-4">Thank You!</h2>
        <p className="text-gray-800 text-lg mb-6">
          Your message has been successfully sent. We will get back to you shortly.
        </p>
        <Link to="/Home">
          <button className="bg-blue-800 text-white px-6 py-3 rounded-full hover:bg-blue-900 transition">
            🔙 Back to Home
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Thanku;
