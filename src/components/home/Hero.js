import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden border-b border-neutral-800">
      <div className="absolute inset-0 z-0">
        {/* Placeholder for background image or video */}
        <div className="w-full h-full bg-neutral-900 opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neutral-950" />
      </div>
      
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase text-white mb-6 mix-blend-difference">
          Visual <br /> Alchemy
        </h1>
        <p className="text-lg md:text-xl font-light tracking-widest uppercase text-neutral-400 max-w-lg">
          Transform your reality through AI-driven imagery.
        </p>
        <div className="mt-12">
            <button className="px-8 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-wider text-sm">
                Start Creating
            </button>
        </div>
      </div>
    </section>
  );
}

