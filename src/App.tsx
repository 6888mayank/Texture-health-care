import { Loader } from '@/components/Loader';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Products } from '@/components/Products';
import { B2BSolutions } from '@/components/B2BSolutions';
import { WhyMTDP } from '@/components/WhyMTDP';
import { PartnershipBanner } from '@/components/PartnershipBanner';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <B2BSolutions />
        <WhyMTDP />
        <PartnershipBanner />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
