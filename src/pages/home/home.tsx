import { Link } from "react-router-dom";
import heroImage from "../../assets/hero.jpg";
import styles from "./home.module.css";

export default function Home() {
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
            I build systems, lead teams, and still think like a <span className={styles.accent}>scientist</span>.
          </h1>
          <p className={styles.subhead}>
            Software developer & engineering leader with a PhD in physics. Currently CTO at Meela - writing on Medium
            and talking about engineering leadership on the side.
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
        <div className={styles.projectGrid}></div>
      </div>

      <div className={styles.twoCol}>
        <div>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitleSm}>Recent talks</h2>
            <Link to="/talks" className={styles.sectionLinkTeal}>
              all talks →
            </Link>
          </div>
        </div>
        <div>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitleSm}>Latest writing</h2>
            <Link to="/writing" className={styles.sectionLink}>
              all writing →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
