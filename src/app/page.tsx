import Header from "@/src/sections/Header";
import Hero from "../sections/Hero";
import FeaturedProjects from "../sections/FeaturedProjects";
import About from "../sections/About";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedProjects />
        <About />
      </main>
    </>
  );
}
