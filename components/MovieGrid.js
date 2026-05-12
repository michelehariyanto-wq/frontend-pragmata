import MovieCard from './MovieCard';
import styles from '../styles/Home.module.css';

export default function MovieGrid({ movies }) {
  if (!Array.isArray(movies) || movies.length === 0) {
    return <p className={styles.emptyState}>Data belum tersedia atau format respons tidak sesuai. Mohon cek backend dan muat ulang.</p>;
  }

  return (
    <div className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard key={movie.id || movie._id || `${movie.judul}-${movie.tahun_rilis}`} movie={movie} />
      ))}
    </div>
  );
}
