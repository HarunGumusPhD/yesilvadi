import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ValueProps from '@/components/ValueProps';
import ProjectFacts from '@/components/ProjectFacts';
import UnitTypes from '@/components/UnitTypes';
import Location from '@/components/Location';
import Lifestyle from '@/components/Lifestyle';
import Pricing from '@/components/Pricing';
import Heritage from '@/components/Heritage';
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
      <ProjectFacts />
      <UnitTypes />
      <Location />
      <Lifestyle />
      <Heritage />
      <Pricing />
      <About />
      <FAQ />
      <LeadForm />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
