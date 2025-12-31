export const Banner = () => {
  return (
    <section className="w-full px-4 md:px-8 lg:px-16 py-8 md:py-12">
      <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden">
        <div className="relative min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
          {/* Background Image */}
          <img
            className="w-full h-full object-cover rounded-2xl"
            src="rectangle-39.png"
            alt="Delivery partner banner"
          />
          
          {/* Content Overlay */}
          <div className="absolute inset-0 flex items-center rounded-2xl">
            <div className="w-full px-6 md:px-12 lg:px-16 py-8 md:py-12">
              <div className="flex flex-col gap-6 md:gap-8 max-w-3xl">
                <div className="flex flex-col gap-4 md:gap-5">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-white leading-tight">
                    Join Our Team of Reliable Delivery Partners!
                  </h1>
                  <p className="text-lg md:text-xl lg:text-2xl font-medium text-white">
                    Earn on your own schedule while helping deliver smiles across the
                    city.
                  </p>
                </div>
                <button className="flex justify-center items-center gap-2.5 px-6 py-4 rounded-md bg-[#1d7bd8] hover:bg-[#1565b8] transition-colors w-fit">
                  <span className="text-lg md:text-xl font-semibold text-white">
                    Become a Delivery Partner
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
