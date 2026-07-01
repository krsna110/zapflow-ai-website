import Hero from "../components/Hero";
import Services from "../components/Services";
import TechStack from "../components/TechStack";
import HowItWorks from "../components/HowItWorks";
import CaseStudies from "../components/CaseStudies";
import LiveDemo from "../components/LiveDemo";
import Metrics from "../components/Metrics";
import Founder from "../components/Founder";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Landing() {
  return (
    <main className="relative">
      <Hero />
      <Services />
      <TechStack />
      <HowItWorks />
      <CaseStudies />
      <LiveDemo />
      <Metrics />
      <Founder />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
