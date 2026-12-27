import styles from "./ImagePlaceholder.module.css";

interface ImagePlaceholderProps {
  label: string;
  image?: string;
  height?: number;
}

export default function ImagePlaceholder({ label, image, height = 220 }: ImagePlaceholderProps) {
  if (image) {
    return (
      <img
        src={image}
        alt={label}
        loading="lazy"
        className={styles.image}
        style={{ height }}
      />
    );
  }

  return (
    <div className={styles.placeholder} style={{ height }}>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
