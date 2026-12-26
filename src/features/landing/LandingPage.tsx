import { Footer } from '@/components/Footer';
import { Hero } from './Hero';
import { Steps } from './Steps';
import { Features } from './Features';
import { Formats } from './Formats';
import { Gallery } from './Gallery';
import { Pricing } from './Pricing';
import { Limits } from './Limits';

/** トップ(紹介ページ)。欄の順番はここで決める */
export const LandingPage = () => (
	<>
		<Hero />
		<main className="wrap">
			<Steps />
			<Features />
			<Formats />
			<Gallery />
			<Pricing />
			<Limits />
		</main>
		<Footer page="home" />
	</>
);
