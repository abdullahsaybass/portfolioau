import React from "react";
import Navbar from "@/app/component/Navbar";
import PortfolioSection from "@/app/component/projects"
import Footer from "@/app/component/footer";


const ProjectPage = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <main className="">
        <PortfolioSection />
      </main>
      <Footer />
    </div>
  );
};

export default ProjectPage;
