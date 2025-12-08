import Head from 'next/head';
import Layout from '@/components/layout/Layout';
import Hero from '@/components/home/Hero';
import Landing from '@/components/home/Landing';
import UploadDropzone from '@/components/upload/UploadDropzone';
import PhotoGenerator from '@/components/generation/PhotoGenerator';

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>The Easel | Visual Alchemy</title>
        <meta name="description" content="AI-driven visual tools for creators." />
      </Head>
      
      <Hero />
      <Landing />
      
      <div id="work" className="bg-neutral-950">
        <UploadDropzone />
        <PhotoGenerator />
      </div>
    </Layout>
  );
}
