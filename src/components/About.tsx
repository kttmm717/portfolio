import { profile } from "@/data/profile";
import { Section } from "./Section";
import styles from "./About.module.css";

export function About() {
  return (
    <Section id="about" label="About" title="自己紹介">
      <div className={styles.body}>
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
