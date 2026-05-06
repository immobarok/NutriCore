
export function ShopHero() {
  return (
    <section className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      >
        <source src="/videos/shop.webm" type="video/webm" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a3c1a]/0 via-transparent to-[#fafaf8]" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-4 h-full flex flex-col justify-end pb-16 md:pb-24">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#d4f291] text-[#1a3c1a] text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1a3c1a]" />
            Shop All
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] tracking-tight">
            Formulations for<br />
            <span className="text-primary">whole body health.</span>
          </h1>
          <p className="mt-6 text-lg text-primary max-w-md">
            Discover science-backed daily essentials designed to support your
            complete microbiome and overall wellness.
          </p>
        </div>
      </div>
    </section>
  );
}