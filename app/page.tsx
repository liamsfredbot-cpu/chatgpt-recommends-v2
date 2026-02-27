import { Hero } from "@/components/Hero";
import { ShiftSection } from "@/components/ShiftSection";
import { ServicesSection } from "@/components/ServicesSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-white/20 selection:text-white">
      <Hero />
      <ShiftSection />
      <ServicesSection />
      <Footer />
    </main>
  );
}
