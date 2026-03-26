import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { WowFactorsSection } from './components/WowFactorsSection';
import { ImpactSection } from './components/ImpactSection';
import { TechStackSection } from './components/TechStackSection';
import { OutroSection } from './components/OutroSection';

export default function App() {
  return (
    <div className="size-full bg-[#050505] text-white overflow-x-hidden scroll-smooth">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <WowFactorsSection />
      <ImpactSection />
      <TechStackSection />
      <OutroSection />
    </div>
  );
}
