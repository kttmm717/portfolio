import { profile } from "@/data/profile";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.inner}>
        <p className={styles.role}>{profile.role}</p>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.lead}>{profile.lead}</p>
        <div className={styles.actions}>
          <a href="#works" className={styles.primary}>
            作品を見る
          </a>
          <a href={profile.githubUrl} className={styles.secondary} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
