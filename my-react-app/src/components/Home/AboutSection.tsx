import { Link } from "react-router-dom";

export default function AboutSection() {
  return (
    <section id="about" className="bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm mb-4 flex items-center">
            <span className="text-yellow-600 mr-2">↳</span> About Us
          </p>
          <h2 className="text-5xl md:text-6xl font-bold mb-12">
            <span className="text-white">From </span>
            <span className="bg-yellow-600 text-black px-4 py-1 rounded-full inline-block">Farm</span>
            <br />
            <span className="text-white">to Your Table</span>
          </h2>
        </div>
        
        <div className="space-y-0 mb-12">
          <div className="border-t border-gray-700 py-6 grid md:grid-cols-2 gap-4">
            <p className="text-gray-400">Only fresh, additive-free ingredients used.</p>
            <h3 className="text-2xl md:text-3xl font-semibold">Pure, Natural Ingredients</h3>
          </div>
          
          <div className="border-t border-gray-700 py-6 grid md:grid-cols-2 gap-4">
            <p className="text-gray-400">Traditional methods, modern quality standards.</p>
            <h3 className="text-2xl md:text-3xl font-semibold">Crafted with Care</h3>
          </div>
          
          <div className="border-t border-gray-700 py-6 grid md:grid-cols-2 gap-4">
            <p className="text-gray-400">We support farmers and environment.</p>
            <h3 className="text-2xl md:text-3xl font-semibold">Community and Sustainability</h3>
          </div>
          <div className="border-t border-gray-700"></div>
        </div>
        
        <div className="flex flex-col items-center">
          <Link to="/about">
            <button className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold px-8 py-4 transition inline-flex items-center">
              View more
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}