import { NavLink } from "react-router-dom";
import styles from "./header.module.css";

const links = [
  { to: "/projects", label: "projects" },
  { to: "/talks", label: "talks" },
  { to: "/writing", label: "writing" },
  { to: "/about", label: "cv / about" },
  { to: "/research", label: "research" },
  { to: "/contact", label: "contact" },
];

export default function Nav() {
  return (
    <div className={styles.nav}>
      <NavLink to="/" className={styles.brand} end>
        <span className={styles.dot} />
        becki wordsworth
      </NavLink>
      <div className={styles.links}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
