export default function Fixtures() {
  return (
    <main className="pt-20 min-h-screen bg-black flex flex-col">
      <section className="relative flex-1 min-h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src="/images1/exmas%20gala%20competition/first-11.jpeg"
          alt="Majesty FC players"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-6">
          <h1 className="font-serif font-black italic text-white text-5xl md:text-7xl lg:text-[96px] leading-[0.95] tracking-[-2px] mb-6">
            Fixtures
          </h1>
          <p className="font-sans font-semibold text-brand-yellow text-lg md:text-xl uppercase tracking-[3px]">
            Coming Soon
          </p>
        </div>
      </section>
    </main>
  );
}
