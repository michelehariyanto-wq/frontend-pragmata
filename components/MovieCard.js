import Link from 'next/link';
import styles from '../styles/Home.module.css';

function getMovieId(movie) {
  if (!movie || typeof movie !== 'object') return null;
  return movie.id_film || movie.id || movie._id;
}

function getMovieSlug(movie) {
  if (!movie || typeof movie !== 'object') return null;
  const title = movie.judul?.toString().trim().toLowerCase().replace(/\s+/g, '-');
  const year = movie.tahun_rilis ? movie.tahun_rilis.toString().trim() : '';
  return title ? encodeURIComponent(`${title}${year ? `-${year}` : ''}`) : null;
}

export default function MovieCard({ movie }) {
  const movieId = getMovieId(movie);
  const movieSlug = movieId ? null : getMovieSlug(movie);
  const href = movieId ? `/movie/${movieId}` : movieSlug ? `/movie/${movieSlug}` : null;

  const cardContent = (
    <>
      <div className={styles.cardImage}>
        <img
          src={movie.cover || '/placeholder.svg'}
          alt={movie.judul || 'Cover film'}
          className={styles.image}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div className={styles.cardBody}>
        <h3>{movie.judul}</h3>
        <span>{movie.tahun_rilis ?? '-'} · {movie.bahasa || '-'}</span>
        <p>{movie.sutradara || 'Tidak ada informasi sutradara'}</p>
      </div>
    </>
  );

  if (!href) {
    return <div className={styles.card}>{cardContent}</div>;
  }

  return (
    <Link href={href} className={styles.card}>
      {cardContent}
    </Link>
  );
}
