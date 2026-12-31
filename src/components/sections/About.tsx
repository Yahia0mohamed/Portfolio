"use client";

// src/components/About.jsx
import React, { useEffect, useRef } from "react";
import { FaReact, FaPython, FaGitAlt, FaHtml5, FaCss3 } from "react-icons/fa";
import {
  SiJavascript,
  SiTailwindcss,
  SiFlutter,
  SiDart,
  SiMongodb,
  SiFirebase,
  SiMysql,
  SiTensorflow,
  SiDjango,
  SiFastapi,
  SiPytorch,
  SiHuggingface,
  SiScikitlearn,
  SiGithubactions,
  SiAngular,
  SiTypescript,
  SiRedux,
  SiNgrx,
  SiDotnet,
} from "react-icons/si";
import { gsap } from "gsap";
import { personalInfo } from "../../data/portfolio";

const skills = [
  // Frontend
  { icon: <FaHtml5 />, label: "HTML" },
  { icon: <FaCss3 />, label: "CSS" },
  { icon: <FaReact />, label: "React" },
  { icon: <SiAngular />, label: "Angular" },
  { icon: <SiRedux />, label: "Redux" },
  { icon: <SiNgrx />, label: "RxJs" },
  { icon: <SiJavascript />, label: "JavaScript" },
  { icon: <SiTypescript />, label: "TypeScript" },
  { icon: <SiTailwindcss />, label: "Tailwind CSS" },
  { icon: <SiDart />, label: "Dart" },
  { icon: <SiFlutter />, label: "Flutter" },

  // Backend
  { icon: <SiMongodb />, label: "MongoDB" },
  { icon: <SiFirebase />, label: "FireBase" },
  { icon: <SiMysql />, label: "MySQL" },
  { icon: <FaPython />, label: "Python" },
  { icon: <SiDjango />, label: "Django" },
  { icon: <SiDjango />, label: "DRF" },
  { icon: <SiFastapi />, label: "FastAPI" },
  { icon: <SiDotnet />, label: "ASP.Net" },

  // AI & ML
  { icon: <SiHuggingface />, label: "Hugging Face" },
  { icon: <SiPytorch />, label: "PyTorch" },
  { icon: <SiTensorflow />, label: "TensorFlow" },
  { icon: "🦙", label: "LLaMA Factory" },
  { icon: <SiScikitlearn />, label: "Scikit‑learn" },

  // Tools
  { icon: <FaGitAlt />, label: "Git" },
  { icon: <SiGithubactions />, label: "GitHub Actions" },
];

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    skillsRef.current = [];

    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );

    tl.fromTo(
      skillsRef.current,
      { opacity: 0, y: 20, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.05,
        ease: "back.out(1.7)",
      },
      "-=0.4"
    );
  }, []);

  const addSkillRef = (el: HTMLDivElement | null) => {
    if (el && !skillsRef.current.includes(el)) {
      skillsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="min-h-screen flex flex-col justify-center items-center text-center sm:text-left bg-bg text-txt px-6 py-20"
    >
      {/* Text Section */}
      <div className="max-w-5xl" ref={textRef}>
        <h2 className="text-4xl md:text-5xl font-bold text-p">About Me</h2>
        <p className="mt-4 text-txt leading-relaxed">
          I’m <span className="text-a font-semibold">{personalInfo.name}</span>,
          a passionate Junior Software Engineer with a strong focus on building
          impactful applications and exploring the cutting edge of Artificial
          Intelligence. My journey started with crafting responsive web
          applications using modern frontend technologies like{" "}
          <strong>React</strong> and <strong>Tailwind CSS</strong>, but quickly
          expanded into backend development with <strong>Django</strong>,
          <strong>DRF</strong>, and <strong>FastAPI</strong>.
          <br />
          <br />
          Alongside my Python-based backend experience, I am actively
          strengthening my expertise in <strong>ASP.NET Core</strong>, focusing
          on building clean, scalable RESTful APIs using modern architectural
          patterns, Entity Framework Core, and SQL-based data modeling. This
          allows me to work confidently across both Python and .NET ecosystems.
          <br />
          <br />
          I’m deeply fascinated by AI & Machine Learning — especially natural
          language processing and computer vision. I’ve worked with frameworks
          like <strong>PyTorch</strong>, <strong>TensorFlow</strong>, and{" "}
          <strong>Scikit‑learn</strong>, and have hands‑on experience with{" "}
          <strong>Hugging Face</strong> and fine‑tuning large language models
          using <strong>LLaMA Factory</strong>.
          <br />
          <br />I love turning complex ideas into real, working solutions.
          Whether it’s building intelligent APIs, training AI models, or
          integrating cloud automation with <strong>GitHub Actions</strong>, my
          goal is always the same — to create software that’s not only
          functional but meaningful.
        </p>
      </div>

      {/* Skills Grid - Old Design Style */}
      {/* Skills Grid */}
      <div className="mt-12 max-w-5xl w-full">
        <div
          className="
      grid
      grid-cols-2
      sm:grid-cols-3
      md:grid-cols-4
      lg:grid-cols-5
      gap-4
      justify-items-center
    "
        >
          {skills.map((skill, index) => (
            <div
              key={index}
              ref={addSkillRef}
              className="
          w-full
          flex items-center gap-2
          justify-center
          bg-secondary/20
          px-4 py-3
          rounded-lg
          hover:bg-a hover:text-bg
          transition-colors
        "
            >
              <span className="text-2xl">{skill.icon}</span>
              <span className="text-sm font-medium">{skill.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
