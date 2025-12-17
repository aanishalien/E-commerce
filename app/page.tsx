import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar"
import GridSection from "@/components/Grid";
export default function Home() {
  return (
    <main className="relative min-h-screen ">
      <Navbar />

      <Hero />

      <GridSection/>
    </main>
  );
}
