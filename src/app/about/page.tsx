import Image from "next/image";
import Navbar from "@/app/component/Navbar"
import Footer from "@/app/component/footer";
import ExpSection from "@/app/component/About/exp";
import Services from "@/app/component/About/abou"
import Stats from '@/app/component/About/stats'
export default function Home() {
  return (
    <div className="">

      <Navbar />
      <ExpSection />
      <Services />
       <Stats />
      <Footer />
     
    </div>
  );
}


// import React from "react";
// import ExpSection from "@/components/About/exp";
// import About from "@/components/About/About";
// import Navbar from "@/components/navbar";
// import Footer from "@/components/footer";
// import Stats from '@/components/About/stats'

// const AboutPage = () => {
//   return (
//     <div className="bg-black min-h-screen text-white">
//       <Navbar />
//       <main className="">
//        <ExpSection />
//        <About />
//        <Stats />
//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default AboutPage;
