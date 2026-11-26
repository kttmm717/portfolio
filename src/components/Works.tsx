import Image from "next/image";
import { works } from "@/data/profile";
import { Section } from "./Section";
import styles from "./Works.module.css";

export function Works() {
  return (
    <Section id="works" label="Works" title="作品">
      <div className={styles.list}>
        {works.map((work) => (
          <article key={work.title} className={styles.card}>
            <a href={work.demoUrl} target="_blank" rel="noreferrer" className={styles.imageLink}>
              <Image
                src={work.image}
                alt={`${work.title}のスクリーンショット`}
                className={styles.image}
                sizes="(max-width: 860px) 100vw, 520px"
                placeholder="blur"
              />
            </a>
            <div className={styles.body}>
              <h3 className={styles.title}>{work.title}</h3>
              <p className={styles.description}>{work.description}</p>
              <ul className={styles.points}>
                {work.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className={styles.tags}>
                {work.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {work.note && <p className={styles.note}>{work.note}</p>}
              <div className={styles.links}>
                <a href={work.demoUrl} target="_blank" rel="noreferrer">
                  Demo ↗
                </a>
                <a href={work.codeUrl} target="_blank" rel="noreferrer">
                  Code ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
