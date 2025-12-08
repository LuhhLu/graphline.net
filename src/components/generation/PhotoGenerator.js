import { useState, useEffect } from 'react';
import { Sparkles, Loader2, Download, RefreshCw } from 'lucide-react';
import clsx from 'clsx';

export default function PhotoGenerator() {
  const [prompt, setPrompt] = useState('');
  const [selectedLora, setSelectedLora] = useState(null);
  const [loraModels, setLoraModels] = useState([]);
  const [isLoadingModels, setIsLoadingModels] = useState(true);
  
  // Generation State
  const [size, setSize] = useState('512'); // '512' | '1024'
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [progressStatus, setProgressStatus] = useState(''); // Text to display during generation

  useEffect(() => {
    fetchLoras();
  }, []);

  const fetchLoras = async () => {
    setIsLoadingModels(true);
    try {
        // Use local proxy to avoid CORS issues
        const res = await fetch('/api/proxy-loras');
        if (!res.ok) throw new Error('Failed to fetch LoRAs');
        const data = await res.json();
        const items = data.items || [];
        setLoraModels(items);
        
        // Select first model by default if none selected
        if (items.length > 0 && !selectedLora) {
            setSelectedLora(items[0].id);
        }
    } catch (error) {
        console.error("Failed to load LoRA models:", error);
    } finally {
        setIsLoadingModels(false);
    }
  };

  const handleGenerate = async () => {
    if (!prompt || !selectedLora) return;
    
    setIsGenerating(true);
    setGeneratedImage(null);
    setProgressStatus('Initializing...');
    
    try {
        // 1. Submit Generation Task
        // Generate a random seed on the client side for reproducibility if needed later
        const seed = Math.floor(Math.random() * 2147483647);
        
        const generateRes = await fetch('/api/proxy-generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                lora_id: selectedLora,
                prompt: prompt,
                negative_prompt: "blurry, low quality, deformed, grainy, bad anatomy", // Default negative prompt
                steps: 20,
                seed: seed,
                size: size 
            })
        });
        
        if (!generateRes.ok) throw new Error('Failed to submit task');
        const { prompt_id } = await generateRes.json();
        
        // 2. Poll for Results
        setProgressStatus('Generating...');
        let isDone = false;
        
        // Polling loop
        while (!isDone) {
            // Wait 1 second before checking
            await new Promise(r => setTimeout(r, 1000));
            
            const waitRes = await fetch(`/api/proxy-wait?prompt_id=${prompt_id}`);
            if (!waitRes.ok) {
                 // If wait fails, we might want to retry or abort. For now, log and continue.
                 console.warn("Poll request failed, retrying...");
                 continue;
            }
            
            const statusData = await waitRes.json();
            
            if (statusData.status === 'done') {
                isDone = true;
                const imageInfo = statusData.images?.[0];
                if (imageInfo) {
                    // 3. Construct Image URL via Proxy
                    const imageUrl = `/api/proxy-image?filename=${imageInfo.filename}&subfolder=${imageInfo.subfolder}&type=${imageInfo.type}`;
                    setGeneratedImage(imageUrl);
                } else {
                    throw new Error('Generation finished but no image returned');
                }
            } else {
                 // Still running
                 // Optional: Update progress status if API supported it
            }
        }
        
    } catch (error) {
        console.error("Generation failed", error);
        alert("Generation failed. Please try again.");
    } finally {
        setIsGenerating(false);
        setProgressStatus('');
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
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Select Model (LoRA)</label>
                        <button onClick={fetchLoras} className="text-neutral-500 hover:text-white transition-colors" title="Refresh Models">
                            <RefreshCw className={clsx("w-4 h-4", isLoadingModels && "animate-spin")} />
                        </button>
                    </div>
                    
                    {isLoadingModels ? (
                        <div className="p-8 border border-neutral-800 flex justify-center text-neutral-500">
                            <Loader2 className="w-6 h-6 animate-spin" />
                        </div>
                    ) : loraModels.length > 0 ? (
                        <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                            {loraModels.map((model) => (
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
                                    <div className="font-bold text-sm uppercase">{model.id}</div>
                                    <div className="text-xs text-neutral-500 mt-1 truncate" title={model.filename}>
                                        {model.filename}
                                    </div>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="p-4 border border-neutral-800 text-neutral-500 text-sm text-center">
                            No models found.
                        </div>
                    )}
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

                {/* Size Selection */}
                <div className="space-y-4">
                    <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Size & Speed</label>
                    <div className="flex gap-4">
                        <button
                            onClick={() => setSize('512')}
                            className={clsx(
                                "flex-1 p-3 border text-center transition-all",
                                size === '512' ? "border-white bg-neutral-900" : "border-neutral-800 bg-black hover:border-neutral-600"
                            )}
                        >
                            <div className="font-bold">512 x 512</div>
                            <div className="text-xs text-neutral-500 mt-1">~20 Secs</div>
                        </button>
                        <button
                            onClick={() => setSize('1024')}
                            className={clsx(
                                "flex-1 p-3 border text-center transition-all",
                                size === '1024' ? "border-white bg-neutral-900" : "border-neutral-800 bg-black hover:border-neutral-600"
                            )}
                        >
                            <div className="font-bold">1024 x 1024</div>
                            <div className="text-xs text-neutral-500 mt-1">~60 Secs</div>
                        </button>
                    </div>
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
                            <p className="text-white uppercase tracking-widest text-xs animate-pulse">
                                {progressStatus || 'Processing...'}
                            </p>
                            <p className="text-neutral-500 text-[10px] tracking-wider">
                                Est. time: {size === '512' ? '~20s' : '~60s'}
                            </p>
                         </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </section>
  );
}

