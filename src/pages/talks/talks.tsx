import PageHeader from "../../components/pageheader/pageheader";
import { talks } from "../../data/talks";
import ImagePlaceholder from "../../components/imageplaceholder/imageplaceholder";
import styles from "./Talks.module.css";

export default function Talks() {
  return (
    <div className="page">
      <PageHeader kicker="speaking" kickerColor="teal">
        Talks &amp; appearances
      </PageHeader>
      {talks.map((talk, i) => (
        <div key={`${talk.year}-${i}`} className={styles.row}>
          <div className={styles.thumb}>
            <ImagePlaceholder label="talk" image={talk.image} height={72} />
          </div>
          <div className={styles.content}>
            <div className={styles.title}>{talk.title}</div>
            <div className={styles.venue}>{talk.venue}</div>
            <div className={styles.year}>{talk.year}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
