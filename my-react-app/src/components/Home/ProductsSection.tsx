import { Link } from "react-router-dom";

export default function ProductsSection() {
  return (
    <section id="products" className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-center text-center md:text-left mb-12 md:mb-16 gap-6 md:gap-16">
          <div className="flex-1">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
              Take a Look<br />at What
            </h2>
            <div className="w-24 sm:w-32 h-1 bg-gray-300 mt-2 mx-auto md:mx-0"></div>
          </div>

          <div className="flex-shrink-0">
            <div className="bg-yellow-500 rounded-full w-24 sm:w-32 h-24 sm:h-32 flex items-center justify-center">
              <span className="text-black font-bold text-sm sm:text-base">PRODUCTS</span>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
              We Proudly<br />Offer
            </h2>
            <div className="w-24 sm:w-32 h-1 bg-gray-300 mt-2 mx-auto md:ml-auto"></div>
          </div>
        </div>

        {/* Product 1 - Milk */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-16 md:mb-20">
          <div className="md:w-1/2">
            <div className="rounded-3xl p-4 sm:p-8 flex items-center justify-center h-64 sm:h-80 md:h-96">
              <img src="/assets/img1.png" alt="Shelf-Stable Milk" className="max-h-full w-auto object-contain" />
            </div>
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900">Shelf-Stable, Farm-Fresh Taste</h3>
            <p className="text-gray-600 text-base sm:text-lg mb-6">
              Naturally fresh, longer-lasting—enjoy rich, farm-fresh milk that stays delicious for days.
            </p>
            <Link to="/products">
              <button className="border-2 border-black px-6 sm:px-8 py-2 sm:py-3 hover:bg-black hover:text-white transition font-medium">
                View more
              </button>
            </Link>
          </div>
        </div>

        {/* Product 2 - Yogurt */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12">
          <div className="md:w-1/2">
            <div className="rounded-3xl p-4 sm:p-8 flex items-center justify-center h-64 sm:h-80 md:h-96">
              <img src="/assets/img2.png" alt="Yogurt" className="max-h-full w-auto object-contain" />
            </div>
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900">Wholesome Yoghurt You'll Love</h3>
            <p className="text-gray-600 text-base sm:text-lg mb-6">
              Smooth, creamy yoghurt made from fresh local milk—naturally delicious every time.
            </p>
            <Link to="/products">
              <button className="border-2 border-black px-6 sm:px-8 py-2 sm:py-3 hover:bg-black hover:text-white transition font-medium">
                View more
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}