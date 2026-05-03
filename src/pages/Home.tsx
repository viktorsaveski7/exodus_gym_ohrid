// Home page — assembles all homepage sections in order
import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import ServicesSection from '../components/sections/ServicesSection';
import TrainersSection from '../components/sections/TrainersSection';
import GallerySection from '../components/sections/GallerySection';
import VideoSection from '../components/sections/VideoSection';
import ContactSection from '../components/sections/ContactSection';

const Home = () => {
  return (
    <main>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <TrainersSection />
      <GallerySection />
      <VideoSection />
      <ContactSection />
    </main>
  );
};

export default Home;
