import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import About from "@/components/About";
import Applications from "@/components/Applications";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#080B10] text-zinc-100">
      <Navbar />
      <div id="sequence">
        <ScrollyCanvas />
      </div>
      <About />
      <Applications />
      <Projects />
      <Services />
      <Footer />
    </main>
  );
}
