import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import ToolsCatalog from "@/components/ToolsCatalog";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import Differentials from "@/components/Differentials";
import About from "@/components/About";
import Trust from "@/components/Trust";
import FinalCTA from "@/components/FinalCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Problem />
        <Services />
        <ToolsCatalog />
        <Process />
        <Industries />
        <Differentials />
        <About />
        <Trust />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}