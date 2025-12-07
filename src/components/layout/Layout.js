import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-white selection:bg-white selection:text-black">
      <Header />
      <main className="flex-grow flex flex-col pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
}

