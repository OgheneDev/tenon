import Navbar from "./components/layout/Navbar";
import Hero from "./components/landing page/Hero";
import Features from "./components/landing page/Features";
import Pricing from "./components/landing page/Pricing";
import Workflow from "./components/landing page/WorkFlow";
import CTA from "./components/landing page/CTA";
import Footer from "./components/layout/Footer";

export default function TenonLanding() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Workflow />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
