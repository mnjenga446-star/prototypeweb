import { Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black text-white">
      <div className="max-w-4xl mx-auto text-center">

        <div className="flex items-center justify-center mb-8">
          <img src="/assets/logo2.png" alt="Limuru Fresh Dairy" className="h-20" />
        </div>

        <div className="flex justify-center gap-6 mb-12">
          <a href="#" className="text-gray-400 hover:text-white transition">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition">
            <Twitter className="w-6 h-6" />
          </a>
        </div>

        <nav className="flex justify-center gap-8 mb-8 text-sm">
          <a href="#" className="text-gray-400 hover:text-white">Home</a>
          <a href="#" className="text-gray-400 hover:text-white">Products</a>
          <a href="#" className="text-gray-400 hover:text-white">About Us</a>
          <a href="#" className="text-gray-400 hover:text-white">Stores</a>
        </nav>

        <p className="text-gray-500 text-sm">
          © 2024 Limuru Dairy. All rights reserved.
        </p>
      </div>
    </section>
  );
}
