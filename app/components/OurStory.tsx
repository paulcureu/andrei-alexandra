import Image from "next/image";

export default function OurStory() {
    return (
        <section className="py-32 md:py-40 px-6 md:px-12 bg-white relative overflow-hidden">
            {/* Subtle decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-stone-200/40 rounded-full blur-3xl -z-10" />

            <div className="max-w-5xl mx-auto text-center">
                {/* Section Header */}
                <div className="mb-16 md:mb-20">
                    <div className="w-12 h-px bg-accent mx-auto mb-6" />
                    <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-stone-500 mb-6 block font-bold">
                        Povestea Noastră
                    </span>
                    <h2 className="text-4xl md:text-6xl font-serif text-[#d4af37] leading-tight">
                        Cum ne-am cunoscut
                    </h2>
                    <div className="w-12 h-px bg-accent mx-auto mt-6" />
                </div>

                {/* Story Text */}
                <div className="space-y-6 text-lg md:text-xl text-stone-600 leading-relaxed max-w-3xl mx-auto mb-20">
                    <p>
                        Totul a început cu o simplă cafea care s-a transformat în ore întregi de conversație.
                        Din acea zi, am știut că există ceva special între noi.
                    </p>
                    <p>
                        Prin aventuri, râsete și momente de liniște, dragostea noastră a crescut
                        într-o călătorie frumoasă pe care suntem nerăbdători să o continuăm împreună.
                    </p>
                    <p className="text-accent font-medium">
                        Abia așteptăm să sărbătorim începutul următorului nostru capitol alături de
                        oamenii noștri dragi.
                    </p>
                </div>

                {/* Photos Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-4xl mx-auto">
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden group shadow-xl border border-stone-100">
                        <Image
                            src="/pexels-cottonbro-3171837.jpg"
                            alt="Couple Photo 1"
                            fill
                            className="object-cover transition-all duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                    </div>
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden md:mt-16 group shadow-xl border border-stone-100">
                        <Image
                            src="/pexels-emma-bauso-1183828-2253870.jpg"
                            alt="Couple Photo 2"
                            fill
                            className="object-cover transition-all duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                    </div>
                </div>
            </div>
        </section>
    );
}
