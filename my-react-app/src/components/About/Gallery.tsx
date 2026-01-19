export default function Gallery() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center gap-3 mb-8">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <h2 className="text-3xl font-bold text-gray-900">GALLERY</h2>
        </div>

        <div className="relative max-w-2xl mx-auto">
          <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg relative mr-20 z-10">
            <div className="aspect-[4/3] flex items-left justify-left">
              <p className="text-gray-500">leadership photo</p>
            </div>
          </div>

          <div className="bg-gray-300 rounded-lg overflow-hidden shadow-2xl relative -mt-20 ml-40 z-20">
            <div className="aspect-[4/3] flex items-right justify-right">
              <p className="text-gray-600">team photo</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
