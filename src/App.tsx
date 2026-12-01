import About from "./components/About";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Industries from "./components/Industries";
import Projects from "./components/Projects";
import Reviews from "./components/Reviews";
import Sizing from "./components/Sizing";
import Solutions from "./components/Solutions";
import WhyChooseUs from "./components/WhyChooseUs";

/** The whole site is one page. Each section is its own component, in page order. */
export default function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <WhyChooseUs />
        <Industries />
        <Solutions />
        <Sizing />
        <Projects />
        <Reviews />
        <HowItWorks />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
