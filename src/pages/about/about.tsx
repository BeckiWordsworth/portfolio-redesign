import PageHeader from "../../components/pageheader/pageheader";
import { timeline } from "../../data/timeline";
import styles from "./About.module.css";

export default function About() {
  return (
    <div className="page">
      <PageHeader kicker="about me">From lab notebooks to codebases</PageHeader>
      <p className={styles.paragraph}>
        I'm a software developer and engineering leader with a background in physics research. After a PhD spent buried
        in data and error bars, I traded the lab for the terminal — bootcamp survivor, career-switcher, still a
        scientist at heart.
      </p>
      <p className={styles.paragraph}>
        Today I lead engineering at Meela, building technology that helps people find the right therapist. I'm the
        person who still gets excited about a clean dataset, a well-designed experiment, or a talk that makes something
        hard feel simple.
      </p>

      <h2 className={styles.sectionTitle}>Career so far</h2>
      {timeline.map((item) => (
        <div key={item.date} className={styles.row}>
          <div className={styles.date}>{item.date}</div>
          <div>
            <div className={styles.role}>{item.role}</div>
            <div className={styles.desc}>{item.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
