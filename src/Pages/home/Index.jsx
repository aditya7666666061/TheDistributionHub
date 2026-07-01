
import FeaturedProducts from "./Components/FeaturedProducts";
import WhyChooseUs from "./Components/WhyChooseUs";
import HowItWorks from "./Components/HowItWorks";
import TopBrands from "./Components/TopBrand";
import Testimonials from "./Components/Testimonials";
import CTA from "./Components/CTA";
import FAQ from "./Components/FAQ";
import Herosection from "./Components/HeroSection";
import Categories from "./Components/Categories";
import TopCards from "./Components/TopCards";

export default function Home() {
  

  return (
    <>
      <Herosection/>

      <Categories/>

      <FeaturedProducts/>

      <TopCards/>

      <WhyChooseUs />

      <HowItWorks/>

      <TopBrands/>

      <FAQ />

      <CTA/>

      <Testimonials />
    </>
  );
}
