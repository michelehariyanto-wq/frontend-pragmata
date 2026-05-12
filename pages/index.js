import { useEffect, useMemo, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import MovieGrid from '../components/MovieGrid';
import { getMovies } from '../services/api';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getMovies();
        setMovies(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || 'Gagal memuat data.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filteredMovies = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return movies;

    return movies.filter((movie) => {
      const fields = [
        movie.judul,
        movie.sutradara,
        movie.bahasa,
        movie.sinopsis,
        movie.tahun_rilis && movie.tahun_rilis.toString()
      ];

      return fields.some((value) => typeof value === 'string' && value.toLowerCase().includes(query));
    });
  }, [movies, searchTerm]);

  return (
    <>
      <Head>
        <title>PragmataFlix</title>
        <meta
          name="description"
          content="Aplikasi film minimalis yang terhubung dengan backend Postman API."
        />
      </Head>

      <div className={styles.page}>
        <Navbar />
        <main className={styles.main}>
          <HeroSection />

          <section className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionLabel}>Now Streaming</p>
              <h2>Daftar Film</h2>
            </div>
            <div className={styles.headerActions}>
              <input
                type="search"
                placeholder="Cari judul, sutradara, bahasa..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className={styles.searchInput}
              />
              <Link href="/add-movie" className={styles.ctaButton}>
                Tambah Film
              </Link>
            </div>
          </section>

          {loading && <p className={styles.feedback}>Memuat film...</p>}
          {error && <p className={styles.error}>{error}</p>}
          {!loading && !error && <MovieGrid movies={filteredMovies} />}
        </main>
      </div>
    </>
  );
}
