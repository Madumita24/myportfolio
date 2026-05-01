import { useState } from "react";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Credentials } from "@/components/portfolio/Credentials";
import { GitHubActivity } from "@/components/portfolio/GitHubActivity";
import { Contact } from "@/components/portfolio/Contact";
import { Cursor } from "@/components/portfolio/Cursor";
import { SceneBackground } from "@/components/portfolio/SceneBackground";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { SparkleTrail } from "@/components/portfolio/SparkleTrail";
import { ClickRipple } from "@/components/portfolio/ClickRipple";
import { EasterEgg } from "@/components/portfolio/EasterEgg";
import { LoadingScreen } from "@/components/portfolio/LoadingScreen";
import { RecruiterCTA } from "@/components/portfolio/RecruiterCTA";
import { GuidedTour } from "@/components/portfolio/GuidedTour";
import { CursorSpotlight } from "@/components/portfolio/CursorSpotlight";

const Index = () => {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <ScrollProgress />
      <CursorSpotlight />
      <SparkleTrail />
      <ClickRipple />
      <EasterEgg />
      <SceneBackground />
      <Cursor />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <GitHubActivity />
      <Credentials />
      <Contact />
      <RecruiterCTA />
      <GuidedTour />
      {showLoader && <LoadingScreen onDone={() => setShowLoader(false)} />}
    </main>
  );
};

export default Index;
