import HeroSection from '@/components/sections/hero';
import PortfolioSection from '@/components/sections/portfolio';
import PackagesSection from '@/components/sections/packages';
import BookingSection from '@/components/sections/booking';

export default function Home() {
  return (
    <>
      <HeroSection />
      <PortfolioSection />
      <PackagesSection />
      <BookingSection />
    </>
  );
}
