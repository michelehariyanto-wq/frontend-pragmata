import Link from 'next/link';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <Link href="/">
          <span>PragmataFlix</span>
        </Link>
      </div>
      <nav className={styles.navLinks}>
        <Link href="/">Home</Link>
        <Link href="/add-movie">Add Movie</Link>
      </nav>
    </header>
  );
}
