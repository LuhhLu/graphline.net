import { useState } from 'react';
import { Sparkles, Loader2, Download } from 'lucide-react';
import clsx from 'clsx';

const LORA_MODELS = [
  { id: 'neon-noir', name: 'Neon Noir', description: 'High contrast, cyberpunk aesthetics' },
  { id: 'analog-film', name: 'Analog Film', description: 'Grainy, warm, vintage photography' },
  { id: 'arch-viz', name: 'Arch Viz', description: 'Clean, modern architectural visualization' },
  { id: 'studio-portrait', name: 'Studio Portrait', description: 'Professional lighting and composition' },
];

export default function PhotoGenerator() {
  const [prompt, setPrompt] = useState('');
  const [selectedLora, setSelectedLora] = useState(LORA_MODELS[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    
    setIsGenerating(true);
    
    // Mock API call
    try {
        // await fetch('/api/generate', { ... })
        await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate 3s generation
        setGeneratedImage(`https://picsum.photos/seed/${Math.random()}/1024/1024`); // Random placeholder
    } catch (error) {
        console.error("Generation failed", error);
    } finally {
        setIsGenerating(false);
    }
  };

  return (
    <section className="w-full py-24 border-t border-neutral-800 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
            <h2 className="text-3xl font-bold uppercase tracking-tighter mb-2">Generation Studio</h2>
            <p className="text-neutral-400">Synthesize new imagery using your fine-tuned models.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Controls */}
            <div className="lg:col-span-1 space-y-8">
                {/* LoRA Selection */}
                <div className="space-y-4">
                    <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Select Model (LoRA)</label>
                    <div className="grid grid-cols-1 gap-2">
                        {LORA_MODELS.map((model) => (
                            <button
                                key={model.id}
                                onClick={() => setSelectedLora(model.id)}
                                className={clsx(
                                    "text-left p-4 border transition-all duration-200",
                                    selectedLora === model.id
                                        ? "border-white bg-neutral-900"
                                        : "border-neutral-800 hover:border-neutral-600 bg-black"
                                )}
                            >
                                <div className="font-bold text-sm uppercase">{model.name}</div>
                                <div className="text-xs text-neutral-500 mt-1">{model.description}</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Prompt Input */}
                <div className="space-y-4">
                    <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Prompt</label>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe your vision..."
                        className="w-full h-32 bg-black border border-neutral-800 p-4 text-white placeholder:text-neutral-600 focus:border-white focus:outline-none resize-none"
                    />
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt}
                    className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
                >
                    {isGenerating ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                        </>
                    ) : (
                        <>
                            <Sparkles className="w-4 h-4" /> Generate
                        </>
                    )}
                </button>
            </div>

            {/* Output */}
            <div className="lg:col-span-2 h-[600px] bg-black border border-neutral-800 flex items-center justify-center relative overflow-hidden">
                {generatedImage ? (
                    <div className="relative w-full h-full group">
                        <img src={generatedImage} alt="Generated" className="w-full h-full object-contain" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                            <button className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform">
                                <Download className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="text-neutral-600 flex flex-col items-center gap-4">
                        <div className="w-16 h-16 border-2 border-neutral-800 rounded-full flex items-center justify-center">
                            <Sparkles className="w-6 h-6 opacity-20" />
                        </div>
                        <p className="uppercase tracking-widest text-sm">Ready to Generate</p>
                    </div>
                )}
                
                {isGenerating && (
                    <div className="absolute inset-0 bg-black/80 z-10 flex items-center justify-center">
                         <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-t-2 border-white rounded-full animate-spin" />
                            <p className="text-white uppercase tracking-widest text-xs animate-pulse">Processing...</p>
                         </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </section>
  );
}

