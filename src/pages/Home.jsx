import HomeHero from "../components/home/HomeHero";
import AboutSection from "../components/home/AboutSection";
import ScrollIndicator from "../components/ScrollProgress";
import ProductsShowcase from "../components/home/HomeProducts";
import HomeFAQ from "../components/home/HomeFAQ";
import LeafPreloader from "../components/LeafPreloader";
export default function Home() {
  return (
    <div>
      <ScrollIndicator/>
      <HomeHero />
      <AboutSection />
      <ProductsShowcase/>
      <HomeFAQ/>
    </div>
  );
}
