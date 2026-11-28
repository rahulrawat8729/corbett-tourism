
function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center bg-gradient-to-r from-green-950 via-green-900 to-green-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="max-w-3xl">
          <p className="uppercase tracking-[4px] text-green-300 font-semibold mb-5">
            Welcome to the Wild
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Discover the
            <span className="block text-green-300">
              Wild Beauty
            </span>
            of Jim Corbett
          </h1>

          <p className="mt-6 text-lg text-gray-200 max-w-xl">
            Experience exciting jungle safaris, peaceful resorts
            and unforgettable adventures surrounded by nature.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="/safaris"
              className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-lg font-semibold transition"
            >
              Explore Safaris
            </a>

            <a
              href="/packages"
              className="border border-white hover:bg-white hover:text-green-900 px-8 py-3 rounded-lg font-semibold transition"
            >
              View Packages
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
