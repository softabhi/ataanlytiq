import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Stats from "../components/Stats";
import Process from "../components/Process";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
    {/* <h1>hello</h1> */}
      <Navbar />
      <Hero />
      <Services />
      {/* <Stats /> */}
      <Process />
      <Testimonials />
      <CTA />
      <Footer />    
    </>
  );
}