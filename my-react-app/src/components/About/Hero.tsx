import { Phone, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
          LIMURU DAIRY <br></br><span className="text-green-500">STORY</span>
        </h1>

        <p className="text-lg text-gray-600 mb-12">
          From humble beginnings to <br />
          trusted dairy, rooted in community <br />
          values.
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
      </div>
    </section>
  );
}
