import HomeHero from "../components/home/HomeHero";
import AboutSection from "../components/home/AboutSection";
import ProductsShowcase from "../components/home/HomeProducts";
import HomeFAQ from "../components/home/HomeFAQ";
export default function Home() {
  return (
    <div>
      <HomeHero />
      <AboutSection />
      <ProductsShowcase/>
      <HomeFAQ/>
    </div>
  );
}
