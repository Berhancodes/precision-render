import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen overflow-x-hidden bg-cream text-ink">
      <Navbar />
      <Hero />
      <About />
      <Footer />
    </main>
  );
};

export default Index;
