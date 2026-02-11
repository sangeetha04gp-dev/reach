import { HomeHero } from '../components/home/Homehero';
import { Features } from '../components/home/Features';
import { Footer } from '../components/layout/Footer';
const Home = () => {
  return (
    <div>       
        <HomeHero />
        <Features />
        <Footer />
    </div>
  );
}
export default Home;