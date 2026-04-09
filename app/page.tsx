import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ValueProps from '@/components/ValueProps';
import Gallery from '@/components/Gallery';
import FloorPlans from '@/components/FloorPlans';
import Location from '@/components/Location';
import About from '@/components/About';
import FAQ from '@/components/FAQ';
import LeadForm from '@/components/LeadForm';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ValueProps />
      <Gallery />
      <FloorPlans />
      <Location />
      <About />
      <FAQ />
      <LeadForm />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
