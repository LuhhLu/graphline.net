import Link from 'next/link';
import { useSession, signIn, signOut } from "next-auth/react";
import { User } from 'lucide-react';

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="w-full py-6 px-8 flex justify-between items-center bg-transparent fixed top-0 z-50 mix-blend-difference text-white">
      <div className="text-2xl font-bold tracking-tighter uppercase">
        <Link href="/">Graphline</Link>
      </div>
      <div className="flex items-center gap-8">
          <nav className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase">
            <Link href="/" className="hover:opacity-70 transition-opacity">Home</Link>
            <Link href="/about" className="hover:opacity-70 transition-opacity">About</Link>
            <Link href="#work" className="hover:opacity-70 transition-opacity">Work</Link>
          </nav>
          
          {session ? (
            <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-2 text-sm font-mono text-neutral-300">
                    <User className="w-4 h-4" />
                    {session.user.name}
                </div>
                <button 
                    onClick={() => signOut()}
                    className="text-xs uppercase tracking-wider border border-white px-3 py-1 hover:bg-white hover:text-black transition-colors"
                >
                    Sign Out
                </button>
            </div>
          ) : (
            <button 
                onClick={() => signIn()}
                className="text-xs uppercase tracking-wider border border-white px-3 py-1 hover:bg-white hover:text-black transition-colors"
            >
                Sign In
            </button>
          )}
      </div>
    </header>
  );
}
