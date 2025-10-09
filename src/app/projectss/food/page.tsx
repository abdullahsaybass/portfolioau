import Image from "next/image";
import Navbar from "@/app/component/Navbar";
import ProjectTemplate from "@/app/component/Project/projectheader";
import ProjectGallery from "@/app/component/Project/projectgallery";
import DesignProcess from "@/app/component/Project/projectimages";
import Footer from "@/app/component/footer";

export default function TomatoApp() {
  return (
    <div className="">
      <Navbar />

      <ProjectTemplate
        title="Tomato – Food Ordering Web App"
        subtitle="Web App / Personal Project"
        description="Tomato is a clean and functional food ordering web app built to practice frontend architecture and state management using React, Vite, and the Context API. It provides a simple browsing and cart experience with responsive design."
        tags={["React", "Vite", "Tailwind CSS", "Context API"]}
        client="Personal Project"
        duration="3 weeks"
        year="2025"
        challenge="Creating a simple, scalable food ordering interface with reusable components and shared state management for the cart and products."
        solution="Used React’s Context API for global state, Tailwind CSS for layout and styling, and Vite for fast build performance and modular structure. The app allows users to browse food items, add them to the cart, and view total prices dynamically."
        results="A lightweight and fully responsive web application that demonstrates clean component organization, state sharing, and consistent UI design."
        overview="Tomato focuses on building real-world app logic from scratch using React without relying on heavy libraries. It’s designed for smooth navigation, quick load times, and an intuitive ordering experience."
        audience="Developers exploring React fundamentals, and anyone learning how to structure a simple e-commerce web app."
        image="/fd8.png"
      />

      <ProjectGallery
        images={[
          { src: "/fd1.png", alt: "Tomato Homepage" },
          { src: "/fd2.png", alt: "Menu Page" },
          { src: "/fd3.png", alt: "Cart Page" },
          { src: "/fd4.png", alt: "Checkout Page" },
          { src: "/fd5.png", alt: "Checkout Page" },
          { src: "/fd6.png", alt: "Checkout Page" },

        ]}
      />

      <DesignProcess
        steps={[
          {
            step: 1,
            title: "Layout & Component Structure",
            desc: "Planned out the main sections — home, menu, and cart — with reusable React components for cards and navigation.",
            duration: "3 days",
          },
          {
            step: 2,
            title: "State Management Setup",
            desc: "Implemented React Context API to manage global cart state, allowing users to add, remove, and update food items easily.",
            duration: "4 days",
          },
          {
            step: 3,
            title: "Styling & Responsiveness",
            desc: "Used Tailwind CSS to ensure consistent spacing, typography, and a mobile-first design approach.",
            duration: "5 days",
          },
          {
            step: 4,
            title: "Testing & Polish",
            desc: "Tested user flow for adding/removing items and ensured smooth performance with minimal dependencies.",
            duration: "3 days",
          },
        ]}
        features={[
          "React Context API for state management",
          "Responsive layout using Tailwind CSS",
          "Dynamic cart and total updates",
          "Reusable components for menus and items",
          "Fast builds and HMR via Vite",
          "Simple and clean UI without clutter",
        ]}
        results="Tomato helped me strengthen my understanding of React’s core concepts, component reusability, and global state handling in a production-like environment."
        previousProject="Trendify – Fashion E-Commerce"
        nextProject="Zenith – AI Chat Platform"
      />

      <Footer />
    </div>
  );
}
