export default function Landing() {
  return (
    <section className="w-full py-24 px-8 bg-neutral-950">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-8">
            The Process
          </h2>
          <div className="space-y-12">
            <div className="border-l border-neutral-800 pl-8">
              <span className="text-sm font-mono text-neutral-500 mb-2 block">01</span>
              <h3 className="text-2xl font-bold uppercase mb-2">Upload</h3>
              <p className="text-neutral-400">
                Drag and drop your visual assets. We support bulk uploading and folder structures to keep your workflow organized.
              </p>
            </div>
            <div className="border-l border-neutral-800 pl-8">
              <span className="text-sm font-mono text-neutral-500 mb-2 block">02</span>
              <h3 className="text-2xl font-bold uppercase mb-2">Select</h3>
              <p className="text-neutral-400">
                Curate your dataset. Choose exactly which images you want to use for training or reference.
              </p>
            </div>
            <div className="border-l border-neutral-800 pl-8">
              <span className="text-sm font-mono text-neutral-500 mb-2 block">03</span>
              <h3 className="text-2xl font-bold uppercase mb-2">Generate</h3>
              <p className="text-neutral-400">
                Apply LoRA models and advanced algorithms to synthesize new visuals that match your unique style.
              </p>
            </div>
          </div>
        </div>
        
        <div className="relative h-full min-h-[500px] bg-neutral-900 border border-neutral-800 p-8 flex items-center justify-center">
             <div className="text-neutral-700 uppercase tracking-widest rotate-90 md:rotate-0">
                 Interface Preview
             </div>
        </div>
      </div>
    </section>
  );
}

