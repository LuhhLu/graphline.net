export default function Footer() {
  return (
    <footer className="w-full py-12 px-8 bg-black text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="text-6xl font-bold tracking-tighter uppercase">Graphline</h2>
          <p className="text-neutral-400 max-w-sm">
            Empowering creators with AI-driven visual tools. Upload, generate, and refine your vision.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-neutral-500 uppercase tracking-wider">
          <p>© {new Date().getFullYear()} Graphline. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

