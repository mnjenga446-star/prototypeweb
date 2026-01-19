import { Phone, Mail } from 'lucide-react';
import Stats from './Stats';

export default function Hero() {
  return (
    <section id="home" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          <span className="text-cyan-500">Limuru Dairy Farmers</span>
        </h1>
        <h2 className="text-3xl md:text-5xl font-bold mb-8">
          <span className="text-green-500 relative inline-block">
            Co-Operative Society
            <svg
              className="absolute -bottom-2 right-0 w-24 h-6"
              viewBox="0 0 100 20"
              preserveAspectRatio="none"
            >
              <path d="M 0 15 Q 50 0, 100 15" stroke="#22c55e" strokeWidth="3" fill="none" />
            </svg>
          </span>
        </h2>
        <p className="text-lg md:text-xl mb-8 text-gray-600 max-w-3xl mx-auto">
          Indulge in the creamy richness and natural 
          <br />smoothness of our dairy products, crafted 
          <br />with care for unmatched freshness.
        </p>
        <div className="flex flex-col items-left space-y-3 mb-12">
          <div className="flex items-center space-x-3">
            <Phone className="text-blue-500" size={24} />
            <span className="text-lg text-gray-700">0713-874647614</span>
          </div>
          <div className="flex items-center space-x-3">
            <Mail className="text-red-500" size={24} />
            <span className="text-lg text-gray-700">limurudairy@gmail.com</span>
          </div>
        </div>

        <Stats />
      </div>
    </section>
  );
}