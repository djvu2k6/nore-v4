import Hero from '@/components/HeroSection';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Process from '@/components/Process';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Projects />
      <Process />
      <Footer />
    </main>
  );
}