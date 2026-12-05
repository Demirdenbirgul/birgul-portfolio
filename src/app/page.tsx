import Header from "@/src/sections/Header";
import Hero from "../sections/Hero";
import FeaturedProjects from "../sections/FeaturedProjects";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedProjects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
