import AboutUs, { Ticker } from '@/components/Home/AboutUs';
import Events from '@/components/Home/Events';
import GalleryTeaser from '@/components/Home/GalleryTeaser';
import HeroSection from '@/components/Home/HeroSection';
import QuickLinks from '@/components/Home/QuickLinks';

export default function Home() {
	return (
		<>
			<HeroSection />
			<Ticker />
			<AboutUs />
			<Events />
			<GalleryTeaser />
			<QuickLinks />
		</>
	);
}
