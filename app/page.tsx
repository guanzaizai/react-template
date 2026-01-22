import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import NavbarGooey from "@/components/Navbar_Gooey";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* <Navbar /> */}
      <NavbarGooey />

      <main className="flex-grow">
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
