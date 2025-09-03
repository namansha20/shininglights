import HeroSection from '@/components/sections/hero';
import PortfolioSection from '@/components/sections/portfolio';
import GallerySection from '@/components/sections/gallery';
import BookingSection from '@/components/sections/booking';

export default function Home() {
  return (
    <>
      <HeroSection />
      <PortfolioSection />
      <GallerySection />
      <BookingSection />
    </>
  );
}
