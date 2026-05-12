import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import { getMovieById, getMovies, deleteMovie } from '../../services/api';
import styles from '../../styles/Movie.module.css';

function normalizeId(value) {
  if (value === undefined || value === null) return null;
  return value.toString();
}

function getMovieSlug(movie) {
  if (!movie || typeof movie !== 'object') return null;
  const title = movie.judul?.toString().trim().toLowerCase().replace(/\s+/g, '-');
  const year = movie.tahun_rilis ? movie.tahun_rilis.toString().trim() : '';
  return title ? `${title}${year ? `-${year}` : ''}` : null;
}

function findMovieByIdentifier(movies, identifier) {
  if (!Array.isArray(movies)) return null;
  return movies.find((movie) => {
    const idMatch = [movie.id_film, movie.id, movie._id].some(
      (value) => normalizeId(value) === identifier
    );
    const slugMatch = getMovieSlug(movie) === identifier;
    return idMatch || slugMatch;
  }) || null;
}

export default function MovieDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;

    async function loadMovie() {
      try {
        const data = await getMovieById(id);
        if (data && typeof data === 'object' && Object.keys(data).length > 0) {
          setMovie(data);
        } else {
          const allMovies = await getMovies();
          const found = findMovieByIdentifier(allMovies, id.toString());
          if (found) {
            setMovie(found);
          } else {
            setError('Film tidak ditemukan.');
          }
        }
      } catch (err) {
        try {
          const allMovies = await getMovies();
          const found = findMovieByIdentifier(allMovies, id.toString());
          if (found) {
            setMovie(found);
            return;
          }
        } catch {
          // ignore fallback error
        }
        setError(err.info || err.message || 'Gagal mengambil detail film.');
      } finally {
        setLoading(false);
      }
    }

    loadMovie();
  }, [id]);

  const handleDelete = async () => {
    if (!movie || !id) return;
    const confirmed = window.confirm('Hapus film ini? Tindakan ini tidak dapat dibatalkan.');
    if (!confirmed) return;

    setDeleting(true);
    setError(null);

    try {
      const movieId = movie.id_film || movie.id || movie._id || id;
      await deleteMovie(movieId);
      router.push('/');
    } catch (err) {
      setError(err.info || err.message || 'Gagal menghapus film.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <Head>
        <title>{movie?.judul ? `${movie.judul} | PragmataFlix` : 'Loading...'}</title>
      </Head>

      <div className={styles.page}>
        <Navbar />
        <main className={styles.main}>
          <Link href="/" className={styles.backLink}>
            ← Kembali ke daftar film
          </Link>

          {loading && <p className={styles.feedback}>Sedang memuat detail...</p>}
          {error && <p className={styles.error}>{error}</p>}

          {movie && (
            <>
              <div className={styles.actionBar}>
                <Link href={`/movie/${encodeURIComponent(id)}/edit`} className={styles.editButton}>
                  Edit Film
                </Link>
                <button type="button" className={styles.deleteButton} onClick={handleDelete} disabled={deleting}>
                  {deleting ? 'Menghapus...' : 'Hapus Film'}
                </button>
              </div>

              <div className={styles.detailCard}>
                <div className={styles.cover}>
                  <img
                    src={movie.cover || '/placeholder.svg'}
                    alt={movie.judul || 'Cover film'}
                    className={styles.coverImage}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className={styles.meta}>
                  <h1>{movie.judul || 'Judul tidak tersedia'}</h1>
                  <div className={styles.subline}>
                    <span>{movie.tahun_rilis || '-'}</span>
                    <span>{movie.bahasa || '-'}</span>
                    <span>Rating {movie.rating ?? '-'}</span>
                  </div>
                  <p className={styles.synopsis}>{movie.sinopsis || 'Sinopsis belum tersedia.'}</p>
                  <div className={styles.infoGrid}>
                    <div>
                      <h3>Sutradara</h3>
                      <p>{movie.sutradara || 'Tidak tersedia'}</p>
                    </div>
                    <div>
                      <h3>Bahasa</h3>
                      <p>{movie.bahasa || 'Tidak tersedia'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}
