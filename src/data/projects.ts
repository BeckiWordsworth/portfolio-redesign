import type { Project } from "./types";
import duophysics from "../assets/Duophysics.png";
import seminar from "../assets/Seminarnotes.png";
import exercise from "../assets/Exercise.png";
import space from "../assets/space.jpg";
import blog from "../assets/basic-blog-next.png";
import recruitment from "../assets/recruitment.png";

export const projects: Project[] = [
  {
    id: "proj-1",
    imgPlaceholder: "screenshot: physics game",
    image: duophysics,
    title: "Physics game",
    desc: "Physics quizzes with added gamification and data visualisation",
    tags: ["React", "Node", "MongoDB"],
  },
  {
    id: "proj-2",
    imgPlaceholder: "photo: Basic Blog",
    image: blog,
    title: "Basic Blog",
    desc: "A basic full stack blog website built in Next.js. Auth with JWT and styling with CSS modules",
    tags: ["Next", "Javascript", "MongoDB"],
  },
  {
    id: "proj-3",
    imgPlaceholder: "screenshot: seminarnotes",
    title: "Seminar notes",
    image: seminar,
    desc: "Watch lectures online and discuss with other students during the seminars",
    tags: ["React", "Node", "MongoDB"],
  },
  {
    id: "proj-4",
    imgPlaceholder: "screenshot: fitness app",
    image: exercise,
    title: "Fitness App",
    desc: "A exercise app built with React. There is also a gamification page where you get badges for different levels of points/exercise you complete. It utilises Novi's data visualisation library for the statistics page.",
    tags: ["React", "Nivo", "SCSS"],
  },
  {
    id: "proj-5",
    imgPlaceholder: "screenshot: fitness app",
    image: recruitment,
    title: "A little recruitment website",
    desc: "A job listing website built with vanilla PHP, HTML, and Tailwind CSS. Highlights include an auth system with sessions and a custom router built from scratch that takes params & middleware.",
    tags: ["PHP", "Tailwind"],
  },
  {
    id: "proj-6",
    imgPlaceholder: "photo: Space Avengers",
    image: space,
    title: "Space Avengers",
    desc: "A weekend prototype built at a hackathon, connecting sensors to a live dashboard.",
    tags: ["Phaser.js", "Javascript"],
  },
];
