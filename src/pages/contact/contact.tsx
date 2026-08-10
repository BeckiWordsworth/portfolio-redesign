import PageHeader from "../../components/pageheader/pageheader";
import styles from "./contact.module.css";

const links = [
  { label: "linkedin.com/in/beckiwordsworth", href: "https://linkedin.com/in/beckiwordsworth" },
  { label: "medium.com/@becki.wordsworth", href: "https://medium.com/@becki.wordsworth" },
  { label: "github.com/beckiwordsworth", href: "https://github.com/beckiwordsworth" },
];

export default function Contact() {
  return (
    <div className={styles.page}>
      <PageHeader kicker="say hi">Get in touch</PageHeader>
      <p className={styles.intro}>Happy to chat about engineering leadership, physics, or anything in between.</p>
      <div className={styles.links}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            className={styles.link}
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
