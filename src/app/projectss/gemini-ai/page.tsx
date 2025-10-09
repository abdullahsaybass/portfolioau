"use client";

import Navbar from "@/app/component/Navbar";
import ProjectTemplate from "@/app/component/Project/projectheader";
import ProjectGallery from "@/app/component/Project/projectgallery";
import DesignProcess from "@/app/component/Project/projectimages";
import Footer from "@/app/component/footer";

export default function CodeVerse() {
  return (
    <div className="">
      <Navbar />

      <ProjectTemplate
        title="CodeVerse"
        subtitle="Interactive Coding Program Website"
        description="CodeVerse is a modern and responsive platform designed for aspiring developers to learn, practice, and grow their coding skills. Built using Tailwind CSS and Next.js, it offers a clean UI, structured learning modules, and engaging visuals."
        tags={["Next.js", "Tailwind CSS", "React", "Frontend Development"]}
        client="Personal Project"
        duration="4 weeks"
        year="2025"
        challenge="Designing a visually appealing and intuitive platform for coding learners with responsive layouts and structured lesson flow."
        solution="Leveraged Tailwind CSS for rapid UI development, ensuring clean, modern, and fully responsive design components optimized for all devices."
        results="Delivered a polished learning platform featuring modern UI, organized course layouts, and seamless navigation for developers of all levels."
        overview="CodeVerse demonstrates how powerful Tailwind CSS and Next.js can be when combined to build elegant, scalable, and responsive education-based websites."
        audience="Students, coding enthusiasts, and self-learners looking for a smooth online coding experience."
        image="/cd4.png"
      />

      <ProjectGallery
        images={[
          { src: "/cd1.png", alt: "CodeVerse Home Page" },
          { src: "/cd2.png", alt: "Course Dashboard" },
          { src: "/cd3.png", alt: "Lesson Page Design" },
          // { src: "/projects/codeverse-4.png", alt: "Responsive Layout View" },
        ]}
      />

      <DesignProcess
        steps={[
          {
            step: 1,
            title: "Research & Ideation",
            desc: "Explored existing coding education platforms like FreeCodeCamp and Codecademy to identify UI and UX improvement opportunities.",
            duration: "1 week",
          },
          {
            step: 2,
            title: "Wireframing & Prototyping",
            desc: "Created Figma wireframes emphasizing clarity, structure, and visual hierarchy for lessons and progress tracking.",
            duration: "1 week",
          },
          {
            step: 3,
            title: "Development & Styling",
            desc: "Implemented responsive layouts using Tailwind CSS utilities and React components for reusability and consistency.",
            duration: "1.5 weeks",
          },
          {
            step: 4,
            title: "Testing & Optimization",
            desc: "Optimized load performance and responsiveness across mobile, tablet, and desktop screens before deployment.",
            duration: "3 days",
          },
        ]}
        features={[
          "Responsive Tailwind-based design",
          "Interactive course pages and lesson modules",
          "Modern grid layout with smooth animations",
          "Dark/light theme ready architecture",
          "Clean and minimal design system",
        ]}
        results="CodeVerse delivers a fast, elegant, and easy-to-navigate coding platform UI built purely with Tailwind CSS and Next.js."
        previousProject="AI Resume Reviewer"
        nextProject="Portfolio Redesign"
      />

      <Footer />
    </div>
  );
}
