import type { Talk } from "./types";
import data from "../assets/DataInnovation2025.jpg";
import wids from "../assets/WiDSMarch2024.jpeg";
import witr from "../assets/regatta2023.jpeg";
import linkedin from "../assets/technigolinkedin.jpeg";
import confidence from "../assets/confidence.jpg";
import sthlm from "../assets/sthlm.jpeg";
import openhack from "../assets/openhack.jpeg";
import craftcon from "../assets/craftcon.jpg";
import conversations from "../assets/conversations.jpg";

export const talks: Talk[] = [
  {
    year: "Oct 2026",
    title: "The Hidden Cost of Micro-Decisions: Building Scalable Decision Pipelines for Technology Leaders",
    image: conversations,
    venue: "CTO Craft Conversations",
  },
  {
    year: "Sept 2026",
    title: "The Hard Calls: Leadership, Missteps, and What You Don't Say Out Loud",
    image: craftcon,
    featured: true,
    venue: "CTO Craft Con: Amsterdam",
  },
  {
    year: "Oct 2025",
    title: "Building Confidence in Code: The Journey, One Step at a Time",
    image: confidence,
    featured: true,
    venue: "Tjejer kodar's 10-year birthday event",
  },
  {
    year: "May 2025",
    title: "Handling Big Data Without Big Problems: Designing Scalable Web Architecture for Complex Data",
    image: data,
    featured: true,
    venue: "Data Innovation Summit",
  },

  {
    year: "March 2024",
    title: "Transparency in Innovation - Using Explainable AI (XAI) to Navigate Challenges in Drug Development",
    image: wids,
    venue: "Women in Data Science Conference",
  },
  {
    year: "Oct 2023",
    title: "The Genie in the Bottle: The Ethics of Generative AI",
    image: witr,
    venue: "Women in Tech Regatta Conference",
  },
  {
    year: "1-2 times a year",
    title: "Unlock your Linkedin potential: Tips and tricks to attract more recruiters",
    image: linkedin,
    venue: "Technigo Guest Lecturer",
  },
  {
    year: "2019-present",
    title: "Event Organiser: Running Stockholm's biggest Javascript Meetup",
    venue: "sthlm.js Meetup",
    image: sthlm,
  },
  {
    year: "2018 & 2019",
    title: "Openhack Hackathon - Organiser of 48 hour event with over 100 participants in Stockholm",
    venue: "Openhack: Hack for Humanity",
    image: openhack,
  },
];
