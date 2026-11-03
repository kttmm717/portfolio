import { developmentAreas, skillGroups } from "@/data/profile";
import { Section } from "./Section";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <Section id="skills" label="Skills" title="スキル">
      <div className={styles.groups}>
        {skillGroups.map((group) => (
          <div key={group.title} className={styles.group}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <ul className={styles.tags}>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.areas}>
        <h3 className={styles.groupTitle}>開発領域</h3>
        <ul className={styles.areaList}>
          {developmentAreas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
