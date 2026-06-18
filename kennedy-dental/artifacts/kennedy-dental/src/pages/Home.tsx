import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import ClinicHours from "@/components/ClinicHours";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Whitening from "@/components/Whitening";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="w-full min-h-screen font-sans bg-background text-foreground selection:bg-primary/20">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <ClinicHours />
        <Services />
        <WhyUs />
        <Whitening />
        <Gallery />
        <Reviews />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
