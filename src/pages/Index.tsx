import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Gallery } from "@/components/site/Gallery";
import { Services } from "@/components/site/Services";
import { Courses } from "@/components/site/Courses";
import { ServiceMenu } from "@/components/site/ServiceMenu";
import { Treatments } from "@/components/site/Treatments";
import { VideoShowcase } from "@/components/site/VideoShowcase";
import { Testimonials } from "@/components/site/Testimonials";
import { About } from "@/components/site/About";
import { Differentials } from "@/components/site/Differentials";
import { Policies } from "@/components/site/Policies";
import { FAQ } from "@/components/site/FAQ";
import { InstagramFeed } from "@/components/site/InstagramFeed";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Gallery />
      <Services />
      <Courses />
      <ServiceMenu />
      <Treatments />
      <VideoShowcase />
      <Testimonials />
      <About />
      <Differentials />
      <Policies />
      <FAQ />
      <InstagramFeed />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default Index;
