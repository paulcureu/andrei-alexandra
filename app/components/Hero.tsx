import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex flex-col items-center justify-center text-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <Image
                    src="/pexels-pixabay-265722.jpg"
                    alt="Wedding Background"
                    fill
                    className="object-cover animate-zoom-in"
                    priority
                />
                {/* Simplified Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-background/95" />
            </div>

            <div className="z-10 px-4 text-white max-w-4xl">
                {/* Decorative line */}
                <div className="w-16 h-px bg-accent mb-8 mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }} />

                <p className="text-sm md:text-base tracking-[0.25em] uppercase mb-6 text-white/90 font-medium opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    Vă invităm la nunta noastră
                </p>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                    Andrei <span className="text-accent">&</span> Alexandra
                </h1>

                <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 text-lg md:text-xl font-light text-white/90 mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
                    <p>20 Septembrie 2025</p>
                    <span className="hidden md:block w-1 h-1 rounded-full bg-accent"></span>
                    <p>București, România</p>
                </div>

                {/* Decorative line */}
                <div className="w-16 h-px bg-accent mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '1.1s' }} />

                {/* Save the Date indicator */}
                <div className="mt-16 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
                    <p className="text-xs tracking-[0.3em] uppercase text-white/70 mb-4">
                        Rezervați data
                    </p>
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
                        <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    </div>
                </div>
            </div>
        </section>
    );
}
