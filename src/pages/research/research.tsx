import PageHeader from "../../components/pageheader/pageheader";
import { thesis, interests, publications } from "../../data/research";
import styles from "./Research.module.css";

export default function Research() {
  return (
    <div className="page">
      <PageHeader kicker="research & PhD" kickerColor="teal">
        Before the code, a physics thesis
      </PageHeader>
      <p className={styles.paragraph}>
        My research background still shapes how I build software: hypothesis-driven, data-obsessed, and a little
        allergic to hand-waving.
      </p>

      <div className={styles.thesisCard}>
        <div className={styles.thesisKicker}>Doctoral thesis</div>
        <div className={styles.thesisTitle}>{thesis.title}</div>
        <div className={styles.thesisMeta}>
          {thesis.university}, {thesis.year}
        </div>
        <p className={styles.thesisAbstract}>{thesis.abstract}</p>
      </div>

      <h2 className={styles.sectionTitle}>Research interests</h2>
      <div className={styles.interests}>
        {interests.map((tag) => (
          <span key={tag} className={styles.interestTag}>
            {tag}
          </span>
        ))}
      </div>

      <h2 className={styles.sectionTitle}>Publications</h2>
      {publications.map((pub, i) => (
        <div key={`${pub.title}-${i}`} className={styles.pubRow}>
          <span className={styles.pubTitle}>{pub.title}</span>
          <br />
          <span className={styles.pubMeta}>
            {pub.venue}, {pub.year}
          </span>
        </div>
      ))}
    </div>
  );
}
