import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import LocationTracker from "@/components/LocationTracker";
import About from "@/components/About";
import Catering from "@/components/Catering";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <LocationTracker />
        <About />
        <Catering />
      </main>
      <Footer />
    </>
  );
}
