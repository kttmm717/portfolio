import { profile } from "@/data/profile";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <a href={profile.githubUrl} target="_blank" rel="noreferrer" className={styles.github}>
          GitHub ↗
        </a>
        <small>© {profile.name}</small>
      </div>
    </footer>
  );
}
