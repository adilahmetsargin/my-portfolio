import type { Project } from "../components/ProjectCard";


const projects: Project[] = [
  {
    id: 1,
    title: "Shoppingly - Minimal Shopping List App",
    description:
      "React + Expo style app mock. Simple UX for quick lists and sharing.",
    tech: ["React", "Redux Toolkit", "TypeScript"],
    demo: "https://example.com/demo/shoppingly",
    github: "https://github.com/yourusername/Shoppingly",
    image: null,
  },
  {
    id: 2,
    title: "My Task Board - Task Management Web App",
    description:
      "A modern Task Management Web App built with React, Vite, and TypeScript. This app lets users create, edit, and track tasks in a clean and minimal UI. Perfect for personal productivity or small team planning.",
    tech: ["React", "TypeScript", "Redux Toolkit"],
    demo: "https://aasmytaskboard.netlify.app/",
    github: "https://github.com/adilahmetsargin/myTaskBoard",
    image: null,
  },
  {
    id: 3,
    title: "Portfolio Website v1",
    description:
      "This site — built with React and CSS. Mobile-first, animated.",
    tech: ["React", "CSS"],
    demo: "https://example.com/demo/portfolio",
    github: "https://github.com/yourusername/portfolio",
    image: null,
  },
  {
    id: 4,
    title: "Recipe Finder App",
    description:
      "A modern, responsive recipe search application built with React + TypeScript + TheMealDB API. Find delicious recipes, view details, and save your favorites!",
    tech: ["React","TypeScript", "Axios", "Redux Toolkit", "CSS", "TheMealDB API", "Framer Motion"],
    demo: "https://aasrecipefinderapp.netlify.app/",
    github: "https://github.com/adilahmetsargin/recipeFinderApp",
    image: null,
  },
];

export default projects;
