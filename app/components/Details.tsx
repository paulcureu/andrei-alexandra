import Image from "next/image";
export default function Details() {
  return (
    <section className="py-24 md:py-32 bg-stone-50 relative overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-20 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-stone-200/30 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-accent mb-6 block font-bold">
            Detalii
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-[#1a1a1a] font-bold">
            Când și Unde
          </h2>
        </div>

        {/* Event Cards - Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Ceremony */}
          <div className="text-center space-y-6">
            <div className="inline-block p-4 bg-white rounded-full shadow-md mb-4">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
              </svg>
            </div>
            <h3 className="text-3xl md:text-4xl font-serif text-accent mb-6">Cununia Religioasă</h3>
            <div className="space-y-3 text-stone-700">
              <p className="text-2xl font-serif font-bold text-accent">Ora 15:00</p>
              <div className="pt-4 space-y-2 text-lg">
                <p className="font-semibold text-foreground">Catedrala Sfântul Iosif</p>
                <p>Strada General H. M. Berthelot 19</p>
                <p>București, România</p>
              </div>
            </div>
          </div>

          {/* Reception */}
          <div className="text-center space-y-6 lg:mt-12">
            <div className="inline-block p-4 bg-white rounded-full shadow-md mb-4">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 15.54v-9.17a1.5 1.5 0 00-1.5-1.5H4.5a1.5 1.5 0 00-1.5 1.5v9.17a1.5 1.5 0 001.5 1.5h15a1.5 1.5 0 001.5-1.5zm-10.5 4.5v-3m6 3v-3"></path>
              </svg>
            </div>
            <h3 className="text-3xl md:text-4xl font-serif text-accent mb-6">Petrecerea</h3>
            <div className="space-y-3 text-stone-700">
              <p className="text-2xl font-serif font-bold text-accent">Ora 18:00</p>
              <div className="pt-4 space-y-2 text-lg">
                <p className="font-semibold text-foreground">Palatul Bragadiru</p>
                <p>Calea Rahovei 147-153</p>
                <p>București, România</p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Image Section */}
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl group">
            <Image
              src="/pexels-rocsana99-948185.jpg"
              alt="Venue"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <a
                href="https://maps.app.goo.gl/cex8bcHP5W6mib7d6"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-black text-foreground hover:bg-accent hover:text-white transition-all duration-300 uppercase tracking-[0.15em] text-sm font-bold shadow-xl rounded-sm"
              >
                Vezi Locația pe Hartă
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
