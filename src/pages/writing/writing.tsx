import PageHeader from "../../components/pageheader/pageheader";
import { articles } from "../../data/articles";
import ImagePlaceholder from "../../components/imageplaceholder/imageplaceholder";
import styles from "./Writing.module.css";

export default function Writing() {
  return (
    <div className="page">
      <PageHeader kicker="writing">Notes from Medium</PageHeader>
      <p className={styles.intro}>
        Longer thoughts on engineering leadership, data and building teams -{" "}
        <a href="https://medium.com/@becki.wordsworth" target="_blank" rel="noreferrer" className={styles.mediumLink}>
          read more on Medium ↗
        </a>
      </p>
      {articles.map((article) => (
        <a
          key={article.title + article.date}
          href={article.mediumUrl}
          target="_blank"
          rel="noreferrer"
          className={styles.row}
        >
          <div className={styles.thumb}>
            <ImagePlaceholder label="medium" image={article.image} height={72} />
          </div>
          <div className={styles.content}>
            <div className={styles.title}>{article.title} ↗</div>
            <div className={styles.desc}>{article.desc}</div>
            <div className={styles.date}>{article.date}</div>
          </div>
        </a>
      ))}
    </div>
  );
}
