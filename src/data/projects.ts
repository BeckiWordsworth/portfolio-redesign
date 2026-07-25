import type { Project } from "./types";
import physicsHero from "../assets/physics-hero.jpg";

export const projects: Project[] = [
  {
    id: "proj-1",
    imgPlaceholder: "screenshot: physics game",
    image: physicsHero,
    title: "Physics game",
    desc: "Physics quizzes with added gamification and data visualisation",
    tags: ["React", "Node", "MongoDB"],
  },
  {
    id: "proj-2",
    imgPlaceholder: "screenshot: data storytelling toolkit",
    title: "Open-source data storytelling toolkit",
    desc: "An exercise app using React and Novi data visualisation library to gamify fitness monitoring",
    tags: ["Javascript", "Novi.js", "React"],
  },
  {
    id: "proj-3",
    imgPlaceholder: "screenshot: physics simulation playground",
    title: "Physics simulation playground",
    desc: "Interactive simulations exploring classic physics problems in the browser.",
    tags: ["Canvas", "physics", "side project"],
  },
  {
    id: "proj-4",
    imgPlaceholder: "photo: hackathon prototype",
    title: "IoT hackathon prototype",
    desc: "A weekend prototype built at a hackathon, connecting sensors to a live dashboard.",
    tags: ["IoT", "hackathon"],
  },
];
