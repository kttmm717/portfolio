import { experiences } from "@/data/profile";
import { Section } from "./Section";
import styles from "./Experience.module.css";

export function Experience() {
  return (
    <Section id="experience" label="Experience" title="経歴">
      <ol className={styles.timeline}>
        {experiences.map((experience) => (
          <li key={experience.title} className={styles.item}>
            <p className={styles.role}>{experience.role}</p>
            <h3 className={styles.title}>{experience.title}</h3>
            <p className={styles.description}>{experience.description}</p>
            <ul className={styles.tasks}>
              {experience.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
            {experience.tags && (
              <ul className={styles.tags}>
                {experience.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
