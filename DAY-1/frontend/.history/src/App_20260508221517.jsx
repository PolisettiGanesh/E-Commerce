import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from "./components/FeaturedProducts";
import Categories from './components/Categories';
import SaleBanner from './components/SaleBanner';
import Testimonials from './components/Testimonials';
import Newsletter from './components/NewsLetter';
import Footer from './components/Footer';
import Signin from './pages/sign-in/Signin';
import Signup from './pages/sign-up/Signup';
const App = () => {
  return (
    <>
      <Navbar />
      <Hero/>
      <FeaturedProducts />
      <Categories/>
      <SaleBanner/>
      <Testimonials/>
      <Newsletter />
      <Footer/>
      <Signin/>
      <Signup/>
    </>
  );
};

export default App;
