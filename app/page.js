import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Resort from '@/components/Resort';
import Rooms from '@/components/Rooms';
import Experiences from '@/components/Experiences';
import Gallery from '@/components/Gallery';
import Offers from '@/components/Offers';
import Stay from '@/components/Stay';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Motion from '@/components/Motion';
import { LogoInline } from '@/components/Logo';
import { PetalDefs } from '@/components/PetalOutline';

export default function Home() {
  return (
    <>
      <a href="#resort" className="skip-link">Skip to content</a>
      <PetalDefs />
      <Header logo={<LogoInline />} />
      <main>
        <Hero />
        <Resort />
        <Rooms />
        <Experiences />
        <Gallery />
        <Offers />
        <Stay />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Motion />
    </>
  );
}
