import { Toaster } from "@/components/ui/sonner";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Services } from "./components/Services";
import { WhyUs } from "./components/WhyUs";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
