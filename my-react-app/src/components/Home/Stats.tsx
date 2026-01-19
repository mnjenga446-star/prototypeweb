import { CheckCircle, Milk, MapPin, SmilePlus } from 'lucide-react';

export default function Stats() {
  return (
    <div className="bg-gray-900 rounded-3xl px-6 py-6 md:px-12 md:py-12 inline-block w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 text-left">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="text-green-500" size={24} />
            <p className="text-2xl font-bold text-white">10,000+</p>
          </div>
          <p className="text-sm text-gray-300">Local Farmers Supported</p>
        </div>
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <Milk className="text-white" size={24} />
            <p className="text-2xl font-bold text-white">50,000+</p>
          </div>
          <p className="text-sm text-gray-300">Litres Processed Daily</p>
        </div>
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <MapPin className="text-red-500" size={24} />
            <p className="text-2xl font-bold text-white">30+</p>
          </div>
          <p className="text-sm text-gray-300">Distribution Points</p>
        </div>
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <SmilePlus className="text-yellow-500" size={24} />
            <p className="text-2xl font-bold text-white">100,000+</p>
          </div>
          <p className="text-sm text-gray-300">Happy Consumers</p>
        </div>
      </div>
    </div>
  );
}