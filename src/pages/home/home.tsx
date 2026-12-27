import { Link } from "react-router-dom";
import heroImage from "../../assets/hero.jpg";
import { projects } from "../../data/projects";
import { talks } from "../../data/talks";
import { articles } from "../../data/articles";
import ProjectCard from "../../components/projectcard/projectcard";
import styles from "./home.module.css";

export default function Home() {
  const featuredTalks = talks.filter((talk) => talk.featured).slice(0, 3);
  const featuredProjects = projects.slice(0, 3);
  const latestArticles = articles.slice(0, 3);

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
            <Link to="/talks" className={styles.primaryCta}>
              see my talks →
            </Link>
            <Link to="/writing" className={styles.secondaryCta}>
              read my writing →
            </Link>
          </div>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Talks</h2>
          <Link to="/talks" className={styles.sectionLinkTeal}>
            all talks →
          </Link>
        </div>
        <div className={styles.talkGrid}>
          {featuredTalks.map((talk) => (
            <Link to="/talks" key={`${talk.year}-${talk.title}`} className={styles.talkCard}>
              <img src={talk.image} alt="" loading="lazy" className={styles.talkImage} />
              <div className={styles.talkBody}>
                <div className={styles.talkMeta}>
                  {talk.venue} · {talk.year}
                </div>
                <h3 className={styles.talkTitle}>{talk.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Latest writing</h2>
          <Link to="/writing" className={styles.sectionLink}>
            all writing →
          </Link>
        </div>
        <div className={styles.articleGrid}>
          {latestArticles.map((article) => (
            <a
              key={article.mediumUrl}
              href={article.mediumUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.articleCard}
            >
              <img src={article.image} alt="" loading="lazy" className={styles.articleImage} />
              <div className={styles.articleBody}>
                <div className={styles.articleDate}>{article.date}</div>
                <h3 className={styles.articleTitle}>{article.title}</h3>
                <p className={styles.articleDesc}>{article.desc}</p>
                <div className={styles.articleMore}>read on Medium ↗</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Things I've built</h2>
          <Link to="/projects" className={styles.sectionLink}>
            all projects →
          </Link>
        </div>
        <div className={styles.projectGrid}>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} linkTo="/projects" />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.invite}>
          <h2 className={styles.sectionTitle}>Looking for a speaker?</h2>
          <Link to="/contact" className={styles.primaryCta}>
            Send me a message →
          </Link>
        </div>
      </section>
    </div>
  );
}
