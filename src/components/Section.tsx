import styles from "./Section.module.css";

type Props = {
  id: string;
  title: string;
  label: string;
  children: React.ReactNode;
};

export function Section({ id, title, label, children }: Props) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.label}>{label}</p>
          <h2 id={`${id}-title`} className={styles.title}>
            {title}
          </h2>
        </header>
        {children}
      </div>
    </section>
  );
}
