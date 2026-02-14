import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import SelectedWork from "@/components/SelectedWork";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div>
      <Hero />
      <Stats />
      <SelectedWork />
      <Experience />
      <About />
      <Skills />
      <Contact />
    </div>
  );
}
