import type { Metadata } from "next";
import { personalInfo } from "../src/data/portfolio";
import Header from "../src/components/common/Header";
import Hero from "../src/components/sections/Hero";
import About from "../src/components/sections/About";
import Projects from "../src/components/sections/Projects";
import Footer from "../src/components/common/Footer";
import WorkExperience from "../src/components/sections/experience";

export const metadata: Metadata = {
  title: `${personalInfo.name} - ${personalInfo.role}`,
  description: personalInfo.bio,
  openGraph: {
    title: `${personalInfo.name} - ${personalInfo.role}`,
    description: personalInfo.bio,
    url: "/",
    images: [{ url: personalInfo.image, alt: personalInfo.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} - ${personalInfo.role}`,
    description: personalInfo.bio,
    images: [personalInfo.image],
  },
};

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <WorkExperience />
      <About />
      <Projects />
      {/* <Contact /> */}
      <Footer />
    </div>
  );
}
