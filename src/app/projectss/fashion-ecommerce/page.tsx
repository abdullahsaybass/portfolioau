import Image from "next/image";
import Navbar from "@/app/component/Navbar";
import ProjectTemplate from "@/app/component/Project/projectheader";
import ProjectGallery from "@/app/component/Project/projectgallery";
import DesignProcess from "@/app/component/Project/projectimages";
import Footer from "@/app/component/footer";

export default function FashionEcommerce() {
  return (
    <div className="">
      <Navbar />

      <ProjectTemplate
        title="Flaakko – Fashion E-Commerce Platform"
        subtitle="Personal Project / Web Application"
        description="Flaakko is a simple yet modern fashion e-commerce web app built to practice real-world UI design and state management. The focus was on building a clean layout, responsive product grid, and smooth cart functionality using Context API."
        tags={["React", "Vite", "Tailwind CSS", "Context API"]}
        client="Personal Project"
        duration="2 months"
        year="2025"
        challenge="Building an e-commerce interface that feels lightweight, fast, and scalable without using any backend framework."
        solution="Developed a modular frontend architecture with reusable components, centralized state management using Context API, and clean product filtering and cart logic."
        results="Achieved fast load performance, consistent UI across devices, and simple yet effective shopping interactions."
        overview="This project represents my practical approach to frontend design and functionality. It combines responsive layout, logical data flow, and accessible UX design using modern React tools."
        audience="Developers learning React patterns and users who prefer a minimal shopping experience."
        image="/ecomhead.png"
      />

      <ProjectGallery
        images={[
          { src: "/ECOM-1.png", alt: "Home Page UI" },
          { src: "/ecom2.png", alt: "Product Grid" },
          { src: "/ecom3.png", alt: "Product Details" },
          { src: "/ecom4.png", alt: "Cart Page" },
          { src: "/ecom5.png", alt: "Responsive View" },
          { src: "/ecom6.png", alt: "Responsive View" },
        ]}
      />

      <DesignProcess
        steps={[
          {
            step: 1,
            title: "Planning & Layout",
            desc: "Outlined core pages like home, product grid, details, and cart. Defined the data flow using Context API.",
            duration: "1 week",
          },
          {
            step: 2,
            title: "UI Design",
            desc: "Designed clean and modern layouts with focus on spacing, product visibility, and consistent typography.",
            duration: "1 week",
          },
          {
            step: 3,
            title: "Development",
            desc: "Implemented responsive pages with React and Tailwind. Managed app state globally using Context API.",
            duration: "3 weeks",
          },
          {
            step: 4,
            title: "Testing & Refinement",
            desc: "Tested on multiple devices, optimized for faster build and smooth navigation between routes.",
            duration: "1 week",
          },
        ]}
        features={[
          "React + Vite + Tailwind setup",
          "Global cart management with Context API",
          "Responsive product grid design",
          "Search and category filters",
          "Reusable component architecture",
          "Smooth user navigation",
        ]}
        results="Flaakko helped me solidify my understanding of React state management, component reusability, and layout structuring in real-world UI development."
        previousProject="Zenith – AI Chat Platform"
        nextProject="SmartChef – Food Delivery App"
      />

      <Footer />
    </div>
  );
}
