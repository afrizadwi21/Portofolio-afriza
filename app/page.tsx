"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { ScrollProgress } from "../src/components/ScrollProgress";
import { Navbar } from "../src/components/Navbar";
import { Hero } from "../src/components/Hero";
import { About } from "../src/components/About";
import { Projects } from "../src/components/Projects";
import { TechMarquee } from "../src/components/TechMarquee";
import { Journey } from "../src/components/Journey";
import { Certificates } from "../src/components/Certificates";
import { Contact } from "../src/components/Contact";
import { Footer } from "../src/components/Footer";
import { ProjectItem, PROJECTS } from "../src/lib/data";

const ProjectModal = dynamic(
  () => import("../src/components/ProjectModal").then((m) => m.ProjectModal),
  { ssr: false }
);

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const handleNavigateProject = (index: number) => {
    setSelectedProject(PROJECTS[index]);
  };

  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        <Hero />
        <About />
        <Projects onSelectProject={(proj) => setSelectedProject(proj)} />

        <section id="skills" className="py-16 bg-[var(--rust)] text-[var(--rust-fg)] border-b-2 border-[var(--ink)] relative overflow-hidden">
          <div className="max-w-[1180px] mx-auto px-6">
            <TechMarquee />
            <Journey />
          </div>
        </section>

        <Certificates />

        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />
    </>
  );
}
