import HeroSlider from '../components/home/HeroSlider';
import BrandCarousel from '../components/home/BrandCarousel';
import ProductGrid from '../components/shop/ProductGrid';
import BuilderCTA from '../components/custom-builder/BuilderCTA';

const Home = () => {
  return (
    <div className="w-full">
      <HeroSlider />
      <BrandCarousel />
      <ProductGrid isHomePage={true} />
      <BuilderCTA />

    </div>
  );
};

export default Home;