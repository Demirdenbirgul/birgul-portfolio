import Header from "@/src/sections/Header";
import Hero from "../sections/Hero";
import FeaturedProjects from "../sections/FeaturedProjects";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedProjects />
      </main>
    </>
  );
}
