import Image from "next/image";
import Navbar from "@/app/component/Navbar"
import Hero from '@/app/component/hero'
import MyAdvantages from "./component/myadvantage";
import PortfolioSection from '@/app/component/projects'
import ExperienceJourney from './component/education'
import ServicesSection from "./component/servicesection";
import Footer from "./component/footer";

export default function Home() {
  return (
    <div className="">

      <Navbar />
      <Hero />
      <MyAdvantages />
      <PortfolioSection />
      <ExperienceJourney />
      <ServicesSection />
      <Footer />
    </div>
  );
}
