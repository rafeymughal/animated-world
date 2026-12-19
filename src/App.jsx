import Hero3D from "./Hero3D";
import ScrollSection from "./ScrollSection";
import HorizontalSection from "./HorizontalSection";
import TextAnimation from "./TextAnimation";
import ImageReveal from "./ImageReveal";
import InteractiveSection from "./InteractiveSection";
import ExploreSection from "./ExploreSection";
import CreativeShowcase from "./CreativeShowcase";
function App() {
  return (
    <>
      <main id="experience">
      <Hero3D />
         <ExploreSection />
        <ScrollSection />
        <HorizontalSection />
        <TextAnimation />
        <ImageReveal />
        <InteractiveSection />
              <CreativeShowcase />
      </main>
    </>
  );
}

export default App;