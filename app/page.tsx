import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ClosingSection from "@/components/ClosingSection";
import ProgressBar from "@/components/ProgressBar";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main>
        <div className="noise-overlay" />
        <div className="progress-bar-container" id="progress-bar">
          <div className="progress-bar-fill" id="progress-fill" />
        </div>
        <CustomCursor />
        <ProgressBar />
        <Navbar />
        <HeroSection />
        <ClosingSection />
      </main>
    </SmoothScroll>
  );
}
