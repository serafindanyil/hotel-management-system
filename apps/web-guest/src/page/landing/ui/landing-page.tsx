import { BonusBanner } from './bonus-banner';
import { CategoriesSection } from './categories-section';
import { ExtrasSection } from './extras-section';
import { HeroSection } from './hero-section';
import { StepsSection } from './steps-section';

export const LandingPage = () => (
  <main className="flex flex-1 flex-col">
    <HeroSection />
    <StepsSection />
    <CategoriesSection />
    <ExtrasSection />
    <BonusBanner />
  </main>
);
