import { Instagram, Linkedin, Twitter } from "lucide-react";

export default function Location() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black text-white">
      <div className="max-w-4xl mx-auto text-center">

        <img src="/assets/logo2.png" className="h-20 mx-auto" />

        <h2 className="text-3xl font-bold mb-8">OUR LOCATION</h2>

        <p className="text-gray-300">MAZIWA HOUSE, 4TH FLOOR</p>
        <p className="text-gray-400">P.O. Box 8-00217, LIMURU</p>
        <p className="text-gray-300 mt-4">Cell: 0713-833814</p>

        <div className="flex justify-center gap-6 mt-8">
          <Instagram className="w-6 h-6 text-gray-400 hover:text-white"/>
          <Linkedin className="w-6 h-6 text-gray-400 hover:text-white"/>
          <Twitter className="w-6 h-6 text-gray-400 hover:text-white"/>
        </div>

      </div>
    </section>
  );
}
