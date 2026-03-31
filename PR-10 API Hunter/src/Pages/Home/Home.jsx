import Banner from "../../components/Banner/Banner";
import ShopCategory from "../../components/Shop/ShopCategory";
import Features from "../../components/Features/Feature";
import Testimonials from "../../components/Testimonials/Testimonials";
import CTA from "../../components/CTA/CTA";
import NewArrivals from "../../components/New Arrivals/NewArrivals.jsx";

const Home = () => {
  return (
    <>
      <Banner />
      <ShopCategory />
      <Features />
      <NewArrivals />
      <Testimonials />
     <CTA variant="home" />
    </>
  );
};

export default Home;