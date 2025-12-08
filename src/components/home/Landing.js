import { Upload, Sliders, Sparkles, Layers, Zap, Share2 } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
  <div className="group relative p-8 rounded-3xl bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 hover:bg-neutral-900/80 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="relative z-10 flex flex-col h-full">
        <div className="w-12 h-12 rounded-2xl bg-neutral-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-neutral-400 text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default function Landing() {
  return (
    <section className="w-full py-32 px-4 bg-[#030303] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-24 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
                Workflow Evolved
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
                A complete suite of tools designed for the modern AI artist. From ingestion to generation, every step is optimized for quality and speed.
            </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large Card - Upload */}
            <div className="md:col-span-2 group relative p-10 rounded-3xl bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 overflow-hidden min-h-[300px] flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10 max-w-md">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-6 text-indigo-400">
                        <Upload className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Smart Ingestion</h3>
                    <p className="text-neutral-400">
                        Drag and drop your visual assets. Our system automatically processes, tags, and prepares your data for LoRA training. Support for bulk folders and high-res imagery.
                    </p>
                </div>
                
                {/* Visual Decor */}
                <div className="absolute right-0 bottom-0 w-1/3 h-full bg-gradient-to-l from-neutral-800/50 to-transparent transform skew-x-12 translate-x-12 opacity-50" />
            </div>

            {/* Tall Card - Generate */}
            <div className="md:row-span-2 group relative p-10 rounded-3xl bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 overflow-hidden flex flex-col">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6 text-purple-400">
                        <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Instant Synthesis</h3>
                    <p className="text-neutral-400 mb-8">
                        Generate high-fidelity visuals in seconds. Switch between models, adjust parameters, and iterate faster than ever.
                    </p>
                </div>
                
                {/* Animated UI Mockup */}
                <div className="mt-auto relative w-full aspect-[3/4] bg-black rounded-xl border border-neutral-800 p-4 overflow-hidden">
                    <div className="w-full h-2 bg-neutral-800 rounded-full mb-4" />
                    <div className="w-2/3 h-2 bg-neutral-800 rounded-full mb-8" />
                    <div className="grid grid-cols-2 gap-2">
                        <div className="aspect-square rounded-lg bg-neutral-800 animate-pulse" />
                        <div className="aspect-square rounded-lg bg-neutral-800 animate-pulse delay-75" />
                        <div className="aspect-square rounded-lg bg-neutral-800 animate-pulse delay-150" />
                        <div className="aspect-square rounded-lg bg-neutral-800 animate-pulse delay-200" />
                    </div>
                </div>
            </div>

            {/* Regular Cards */}
            <FeatureCard 
                icon={Sliders} 
                title="Fine-Tuning" 
                desc="Precise control over your model parameters. Adjust weights, steps, and CFG scale." 
            />
            
            <FeatureCard 
                icon={Layers} 
                title="Model Management" 
                desc="Organize your LoRA library. Version control for your trained styles." 
            />

            {/* Wide Bottom Card */}
            <div className="md:col-span-2 group relative p-10 rounded-3xl bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 overflow-hidden flex items-center justify-between">
                 <div className="relative z-10 max-w-lg">
                    <h3 className="text-2xl font-bold text-white mb-2">Ready to scale?</h3>
                    <p className="text-neutral-400">Deploy your models to our high-performance inference API.</p>
                </div>
                <div className="relative z-10">
                    <button className="px-6 py-2 bg-white text-black font-bold rounded-full hover:bg-neutral-200 transition-colors">
                        Read Docs
                    </button>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
