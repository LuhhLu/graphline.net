import Head from 'next/head';
import Layout from '@/components/layout/Layout';

export default function About() {
  return (
    <Layout>
      <Head>
        <title>About | Graphline</title>
      </Head>
      
      <section className="w-full py-24 px-8">
        <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-12">About Us</h1>
            
            <div className="space-y-8 text-lg md:text-xl text-neutral-400 leading-relaxed">
                <p>
                    Graphline exists at the intersection of human creativity and artificial intelligence. 
                    We believe that technology should not replace the artist, but rather extend their reach into new dimensions of expression.
                </p>
                <p>
                    Our platform provides a seamless workflow for training custom models and generating high-fidelity visuals that respect and enhance your unique style.
                </p>
            </div>

            <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-neutral-800 pt-12">
                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Mission</h3>
                    <p className="text-neutral-500">To democratize access to advanced generative AI tools for professional creatives.</p>
                </div>
                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Vision</h3>
                    <p className="text-neutral-500">A future where every creator has a personalized AI assistant that understands their visual language.</p>
                </div>
            </div>
        </div>
      </section>
    </Layout>
  );
}

