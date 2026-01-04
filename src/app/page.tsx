import Footer from "../components/footer/Footer";
import AboutCollege from "../components/home/AboutCollege";
import CTASection from "../components/home/CTASection";
import Departments from "../components/home/Departments";
import Events from "../components/home/Events";
import Facilities from "../components/home/Facilities";
import Gallery from "../components/home/Gallery";
import HeroSection from "../components/home/HeroSection";
import NoticeBoard from "../components/home/NoticeBoard";
import Statistics from "../components/home/Statistics";
import Testimonials from "../components/home/Testimonials";
import { Navbar } from "../components/UI/navbar";


export default function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutCollege />
      <Statistics />
      <Departments />
      <Facilities />
      <NoticeBoard />
      <Events />
      <Testimonials />
      <Gallery />
      <CTASection />
      <Footer />
    </>
  );
}
