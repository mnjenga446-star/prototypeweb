export default function History() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <h2 className="text-3xl font-bold text-white">Limuru Dairy History</h2>
        </div>

        <div className="bg-gray-800 bg-opacity-60 rounded-2xl p-8">
          <div className="relative border-l-4 border-yellow-500 pl-8 space-y-6">

            <p className="text-gray-200 leading-relaxed">
              Limuru Dairy Farmers Co-operative Society was registered in 1962...
            </p>

            <p className="text-gray-200 leading-relaxed">
              In 1963 UNICEF supplied additional cans...
            </p>

            <p className="text-gray-200 leading-relaxed">
              The society acquired land in 1964...
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
