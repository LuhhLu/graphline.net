import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#030303]">
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        {/* Central Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-500/20 rounded-[100%] blur-[120px] opacity-50 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-500/10 rounded-[100%] blur-[100px] opacity-40 pointer-events-none animate-pulse-slow" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto space-y-8">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-4 animate-float">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium text-neutral-300 tracking-wide uppercase">Generative AI Platform</span>
        </div>

        {/* Headline */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-neutral-500">
          The Easel
        </h1>

        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl font-light leading-relaxed">
          Where imagination meets computation. <br className="hidden md:block" />
          Train custom models, generate assets, and refine your vision.
        </p>
        
        {/* CTAs */}
        <div className="flex flex-col md:flex-row gap-4 mt-8">
            <Link href="#work">
                <button className="group relative px-8 py-3 bg-white text-black font-semibold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                    <span className="relative">Start Creating</span>
                </button>
            </Link>
            <Link href="/about">
                <button className="px-8 py-3 bg-neutral-900 text-white font-medium rounded-full border border-neutral-800 hover:bg-neutral-800 hover:border-neutral-700 transition-all hover:scale-105 active:scale-95">
                    View Gallery
                </button>
            </Link>
        </div>
      </div>
      
      {/* Floating UI Elements (Decoration) */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#030303] to-transparent z-10" />
      
    </section>
  );
}
