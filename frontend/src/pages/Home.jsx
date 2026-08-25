import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import HeroSlider from "../components/home/HeroSlider";
import ServicesSection from "../components/home/ServicesSection";
import ScrollZoomSection from "../components/home/ScrollZoomSection";
import BarbersSection from "../components/home/BarbersSection";
import GallerySection from "../components/home/GallerySection";
import ReviewsSection from "../components/home/ReviewsSection";
import BookingSection from "../components/home/BookingSection";
import LocationSection from "../components/home/LocationSection";

function Home() {
  return (
    <main>

      <Navbar />

      <HeroSlider />

      <ServicesSection />

      <ScrollZoomSection />

      <BarbersSection />

      <GallerySection />

      <ReviewsSection />

      <BookingSection />

      <LocationSection />

      <Footer />

    </main>
  );
}

export default Home;
