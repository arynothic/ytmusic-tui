import { CommandExplorer } from '@/components/CommandExplorer';
import { ConfigAndAuth } from '@/components/ConfigAndAuth';
import { Engineering } from '@/components/Engineering';
import { Features } from '@/components/Features';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { Prerequisites } from '@/components/Prerequisites';
import { TuiSimulator } from '@/components/TuiSimulator';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TuiSimulator />
        <Prerequisites />
        <Features />
        <CommandExplorer />
        <ConfigAndAuth />
        <Engineering />
      </main>
      <Footer />
    </>
  );
}
