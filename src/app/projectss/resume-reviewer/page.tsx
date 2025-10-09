"use client";

import Image from "next/image";
import Navbar from "@/app/component/Navbar";
import ProjectTemplate from "@/app/component/Project/projectheader";
import ProjectGallery from "@/app/component/Project/projectgallery";
import DesignProcess from "@/app/component/Project/projectimages";
import Footer from "@/app/component/footer";

export default function ResumeReviewer() {
  return (
    <div className="">
      <Navbar />

      <ProjectTemplate
        title="AI Resume Reviewer"
        subtitle="AI-Powered Resume Feedback Tool"
        description="An intelligent web app that analyzes resumes and provides instant, AI-generated feedback on structure, keywords, and formatting. Designed to help job seekers improve their resumes using real-time suggestions powered by AI."
        tags={["Next.js", "TypeScript", "Tailwind CSS", "OpenAI API"]}
        client="Personal Project"
        duration="3 weeks"
        year="2025"
        challenge="Creating an AI-driven tool that can understand resume context, identify weak points, and provide structured, professional feedback."
        solution="Integrated the OpenAI API with a clean Next.js frontend for smooth input processing and AI response streaming. Implemented prompt tuning to generate concise, recruiter-style evaluations."
        results="A responsive and practical AI assistant capable of reviewing resumes in seconds and offering actionable feedback for improvements."
        overview="This project demonstrates my ability to combine modern frontend development with natural language AI features. It’s optimized for usability, clarity, and meaningful user insights — ideal for both students and professionals preparing for job applications."
        audience="Job seekers, students, and professionals looking to improve their resumes with quick AI assistance."
        image="/re9.png"
      />

      <ProjectGallery
        images={[
          { src: "/re1.png", alt: "Resume Review Interface" },
          { src: "/re2.png", alt: "AI Feedback Results" },
          { src: "/re3.png", alt: "Responsive Layout Preview" },
          { src: "/re4.png", alt: "Responsive Layout Preview" },
          { src: "/re5.png", alt: "Responsive Layout Preview" },
          { src: "/re7.png", alt: "Responsive Layout Preview" },
        ]}
      />

      <DesignProcess
        steps={[
          {
            step: 1,
            title: "Planning & Research",
            desc: "Analyzed how recruiters assess resumes and identified key feedback areas like formatting, keywords, and structure.",
            duration: "1 week",
          },
          {
            step: 2,
            title: "Design & UI Setup",
            desc: "Built a clean, professional UI using Tailwind CSS to ensure a recruiter-like experience that feels intuitive and formal.",
            duration: "1 week",
          },
          {
            step: 3,
            title: "Development & AI Integration",
            desc: "Integrated OpenAI’s API for context-aware feedback and added real-time message streaming for smoother interaction.",
            duration: "2 weeks",
          },
          {
            step: 4,
            title: "Testing & Refinement",
            desc: "Tested various resume formats and improved prompts to deliver consistent, actionable suggestions.",
            duration: "1 week",
          },
        ]}
        features={[
          "AI-based resume evaluation",
          "Real-time feedback streaming",
          "Responsive and minimal UI",
          "Custom prompt tuning for job relevance",
          "Keyword and format analysis",
          "Instant score and suggestions",
        ]}
        results="The project strengthened my understanding of AI prompt design, data validation, and user experience design for real-world, functional AI tools."
        previousProject="Flaakko – Fashion E-Commerce Platform"
        nextProject="Zenith – AI Chat Platform"
      />

      <Footer />
    </div>
  );
}
