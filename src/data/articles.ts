import type { Article } from "./types";
import velocityVsType from "../assets/velocityvstype.webp";
import ownership from "../assets/Ownership.webp";
import goodUx from "../assets/GoodUX.webp";
import compliance from "../assets/compliance.webp";
import modular from "../assets/modular.webp";
import help from "../assets/help.webp";

export const articles: Article[] = [
  {
    title: "Type Safety vs Velocity: Lessons from Using Rust at a Startup",
    mediumUrl:
      "https://medium.com/@becki.wordsworth/type-safety-vs-velocity-lessons-from-using-rust-at-a-startup-a383204398a3",
    desc: "Exploring the trade-off between type safety and development speed through the lens of using Rust at a startup. We reflect on the real-world challenges of balancing Rust’s powerful guarantees with the need to move quickly in fast-paced environments.",
    date: "Mar 2026",
    image: velocityVsType,
  },
  {
    title: "When “Good UX” Isn’t Enough",
    mediumUrl:
      "https://medium.com/@becki.wordsworth/type-safety-vs-velocity-lessons-from-using-rust-at-a-startup-a383204398a3",
    desc: "Most software is designed for efficiency but When you’re building in a mental health context, that model doesn't always fit.",
    date: "Jun 2026",
    image: goodUx,
  },

  {
    title: "The Case for the Modular Monolith in Modern Software Architecture",
    mediumUrl:
      "https://medium.com/@becki.wordsworth/the-case-for-the-modular-monolith-in-modern-software-architecture-6556d6ebfc66",
    desc: 'Microservices promise scalability and flexibility, but adopting distributed systems too early often leads to unnecessary complexity and 	"distributed monoliths." A Modular Monolith offers a pragmatic middle ground by enforcing clear module boundaries within a single application, enabling teams to deliver value faster while remaining ready to evolve into microservices when the need—and organisational maturity—truly exists.',
    image: modular,
    date: "Aug 2024",
  },
  {
    title: "Navigating Technical Debt as an Engineering Leader",
    mediumUrl: "https://medium.com/@becki.wordsworth/navigating-technical-debt-as-a-engineering-leader-eaca48a84cc1",
    desc: "Technical Debt. Whatever your role, it’s probably a term that fills you with dread. While we have all worked with it in one capacity or another, as an engineering leader, it’s your job to navigate the challenges and build strategies for managing technical debt effectively, so everyone can have fewer sleepless nights!",
    image: help,
    date: "Mar 2024",
  },
  {
    title: "Compliance Without Compromise: Building Agile, High-Quality Products in Regulated Environments",
    mediumUrl:
      "https://medium.com/@becki.wordsworth/compliance-without-compromise-building-agile-high-quality-products-in-regulated-environments-e16050db6a44",
    desc: "Compliance Without Compromise: Building Agile, High-Quality Products in Regulated Environments",
    image: compliance,
    date: "Mar 2025",
  },
  {
    title: "Cracking the Code: Navigating the First Week as a Junior Developer",
    mediumUrl: "https://medium.com/@becki.wordsworth/navigating-technical-debt-as-a-engineering-leader-eaca48a84cc1",
    desc: "Joining an organisation as a junior developer can bring with it a number of questions and the biggest one is often ‘what is expected of me? Your are likely navigating a full team of developers, of various levels, for the first time ...",
    date: "2025",
  },
  {
    title: "Making the most of office days for a hybrid team",
    mediumUrl: "https://medium.com/@becki.wordsworth/making-the-most-of-office-days-for-a-hybrid-team-6bc3b5f3ea41",
    desc: "Cards on the table, I like working hybrid. I know it’s not the popular opinion nowadays, but I do. I like the flexibility of being able to work at home but I also like going to the office and socialising with real life people from time to time. My team has been working hybrid since the end of the ...",
    date: "2024",
  },
  {
    title: "Your first role in tech won’t be perfect — and it doesn’t have to be",
    mediumUrl:
      "https://medium.com/@becki.wordsworth/your-first-role-in-tech-wont-be-perfect-and-it-doesn-t-have-to-be-694d89fa6237",
    desc: "Searching for your first developer role after a bootcamp, University, or self study can be hard. No one gets the first job they apply for and during the process you will question everything — is my code not perfect enough? Is my job title confusing? ...",
    date: "2024",
  },
  {
    title: "What to expect when making the leap from developer to Tech Lead",
    mediumUrl:
      "https://medium.com/@becki.wordsworth/what-to-expect-when-making-the-leap-from-developer-to-tech-lead-fdabd123c42a",
    desc: "When I started my career in tech, leadership wasn’t really something I was thinking about — my aim was just on becoming the best programmer I could be. Another reason I hadn’t thought about leadership was that I didn’t really....",
    date: "2024",
  },
  {
    title: 'Distractions — The Death of an Efficient Tech Team"',
    mediumUrl: "https://medium.com/@becki.wordsworth/distractions-the-death-of-an-efficient-tech-team-f3984e09b15f",
    desc: "erhaps you have just taken on the role of Tech Lead or Product Owner and everyone wants to meet with your developers, but you’re wondering… when are they going to get their coding done!? Finding the right balance between shielding the team from too many meetings but helping them to talk with stakeholders who .....",
    date: "2024",
  },
  {
    title: "Breaking in to your new career in Tech",
    mediumUrl:
      "https://medium.com/@becki.wordsworth/breaking-in-to-your-new-career-in-tech-getting-a-job-after-a-bootcamp-or-after-learning-the-b46d1a75c605",
    desc: "New to tech? Practice interviewing like you’ve been practicing code. When many people make the move into development, especially those who have been in other industries, they don’t think much about the application and interview process. ",
    date: "2024",
  },
];
