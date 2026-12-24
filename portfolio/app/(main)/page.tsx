import HeroSection from '../components/HeroSection';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/FeaturedProjects';
import Skills from '../components/Skills';
import Services from '../components/Services';
import Contact from '../components/Contact';
import BackToTop from '../components/BackToTop';

export default function Home() {
  return (
    <>
      <HeroSection />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Services />
      <Contact />
      <BackToTop />
    </>
  );
}
