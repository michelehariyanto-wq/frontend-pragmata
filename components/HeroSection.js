import styles from '../styles/Home.module.css';

export default function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroContent}>
        <p className={styles.heroLabel}>Featured Collection</p>
        <h1>Stream the latest hit films in a sleek, clean interface.</h1>
        <p className={styles.heroText}>
          Temukan rekomendasi film baru, detail lengkap, dan sajian visual ringan ala Netflix minimalis.
        </p>
      </div>
    </section>
  );
}
