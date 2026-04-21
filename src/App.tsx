import { motion } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Services from "./components/Services";
import Zones from "./components/Zones";
import Process from "./components/Process";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import ContactFooter from "./components/ContactFooter";
import WhatsAppSticky from "./components/WhatsAppSticky";

export default function App() {
  return (
    <div className="bg-[#fafafa] min-h-screen text-[#171717] font-sans selection:bg-orange-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Process />
        <Zones />
        <Portfolio />
        <Testimonials />
        <CTA />
      </main>
      <ContactFooter />
      <WhatsAppSticky />
    </div>
  );
}
