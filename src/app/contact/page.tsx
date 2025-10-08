import React from "react";
import Navbar from "@/app/component/Navbar";
import Footer from "@/app/component/footer";
import Contact from "@/app/component/Contact/contact";

const ContactPage = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <main className="">
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
