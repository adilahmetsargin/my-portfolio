import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import projects from "../data/projects";
import "./../styles/projects.css";

export default function Projects() {
  const [width, setWidth] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const isScrollable = projects.length > 3;

  useEffect(() => {
    if (sliderRef.current) {
      const totalScrollWidth = sliderRef.current.scrollWidth;
      const visibleWidth = sliderRef.current.offsetWidth;
      setWidth(totalScrollWidth - visibleWidth);
    }
  }, [projects]);

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Selected Projects</h2>
      <p className="section-sub">
        A few projects demonstrating my skills — demos and source links included.
      </p>

      {isScrollable ? (
        <motion.div
          ref={sliderRef}
          className="projects-slider"
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          {projects.map((p) => (
            <motion.div key={p.id} className="project-slide">
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="projects-grid">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </section>
  );
}
