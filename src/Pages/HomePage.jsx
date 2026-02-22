import Hero from "../Components/Hero";
import ProdectSection from "../Components/ProdectSection";
import AboutPage from "./AboutPage";
import Button from "../Components/Button";
import ContactPage from "./ContactPage";

export default function HomePage() {
  return (
    <div>
      <Hero />

      <ProdectSection />

      <AboutPage />

     <ContactPage/>

    </div>
  );
}
