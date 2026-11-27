import AboutHeroSection from '../sections/AboutPage/AboutHeroSection';
import PhilosophySection from '../sections/AboutPage/PhilosophySection';
import WhatWeDoSection from '../sections/AboutPage/WhatWeDoSection';
import ProcessSection from '../sections/AboutPage/ProcessSection';
import ApproachSection from '../sections/AboutPage/ApproachSection';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <AboutHeroSection />
      <PhilosophySection />
      <WhatWeDoSection />
      <ProcessSection />
      <ApproachSection />
    </div>
  );
}
