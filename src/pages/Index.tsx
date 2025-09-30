import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import VideoTutorial from "@/components/VideoTutorial";
import Testimonials from "@/components/Testimonials";
import Installation from "@/components/Installation";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Features />
      <Stats />
      <VideoTutorial />
      <Testimonials />
      <Installation />
      <Footer />
    </div>
  );
};

export default Index;