import type { ReactNode } from "react";
import styles from "./pageheader.module.css";

interface PageHeaderProps {
  kicker: string;
  kickerColor?: "accent" | "teal";
  children: ReactNode;
}

export default function PageHeader({ kicker, kickerColor = "accent", children }: PageHeaderProps) {
  return (
    <div>
      <div className={kickerColor === "teal" ? styles.kickerTeal : styles.kicker}>{kicker}</div>
      <h1 className={styles.title}>{children}</h1>
    </div>
  );
}
