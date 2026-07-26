import { Link } from "react-router-dom";
import heroImage from "../../assets/hero.jpg";
import { projects } from "../../data/projects";
import { talks } from "../../data/talks";
import { articles } from "../../data/articles";
import ProjectCard from "../../components/projectcard/projectcard";
import styles from "./home.module.css";

export default function Home() {
  const featuredProjects = projects.slice(0, 2);
  const featuredTalks = talks.slice(0, 3);
  const featuredArticles = articles.slice(0, 3);

  return (
    <div>
      <div className={styles.hero}>
        <div className={styles.heroImageWrap}>
          <div className={styles.orbit} />
          <div className={styles.dot} />
          <img src={heroImage} alt="Becki at her desk" className={styles.heroImage} />
        </div>
        <div className={styles.heroCopy}>
          <div className={styles.wave}>👋 hi, I'm Becki</div>
          <h1 className={styles.headline}>
            I build <span className={styles.accent}>systems</span>, lead <span className={styles.accent}>teams</span>,
            and still think like a <span className={styles.accent}>scientist</span>.
          </h1>
          <p className={styles.subhead}>
            Software developer & engineering leader with a PhD in physics. Currently CTO at Meela - writing on Medium
            and talking about engineering on the side.
          </p>
          <div className={styles.chips}>
            <span className={styles.chip}>PhD, Physics</span>
            <span className={styles.chip}>CTO @ Meela</span>
            <span className={styles.chip}>Public speaker</span>
          </div>
          <div className={styles.ctas}>
            <Link to="/projects" className={styles.primaryCta}>
              see my projects →
            </Link>
            <Link to="/research" className={styles.secondaryCta}>
              more about me →
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.sectionWide}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured projects</h2>
          <Link to="/projects" className={styles.sectionLink}>
            see all projects →
          </Link>
        </div>
        <div className={styles.projectGrid}>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} linkTo="/projects" />
          ))}
        </div>
      </div>

      <div className={styles.twoCol}>
        <div>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitleSm}>Recent talks</h2>
            <Link to="/talks" className={styles.sectionLinkTeal}>
              all talks →
            </Link>
          </div>
          {featuredTalks.map((talk) => (
            <Link to="/talks" key={`${talk.year}-${talk.title}`} className={styles.listRow}>
              <div className={styles.listYearTeal}>{talk.year}</div>
              <div>
                <div className={styles.listTitle}>{talk.title}</div>
                <div className={styles.listSub}>{talk.venue}</div>
              </div>
            </Link>
          ))}
        </div>
        <div>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitleSm}>Latest writing</h2>
            <Link to="/writing" className={styles.sectionLink}>
              all writing →
            </Link>
          </div>
          {featuredArticles.map((article) => (
            <Link to="/writing" key={article.title + article.date} className={styles.listRowNoGrid}>
              <div className={styles.listTitle}>{article.title}</div>
              <div className={styles.listSub}>{article.desc}</div>
              <div className={styles.listDate}>{article.date}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
