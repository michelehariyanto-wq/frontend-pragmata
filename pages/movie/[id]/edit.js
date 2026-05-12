import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import { getMovieById, updateMovie } from '../../../services/api';
import styles from '../../../styles/Movie.module.css';

const initialForm = {
  judul: '',
  tahun_rilis: '',
  sutradara: '',
  sinopsis: '',
  rating: '',
  bahasa: '',
  cover: ''
};

export default function EditMovie() {
  const router = useRouter();
  const { id } = router.query;
  const [form, setForm] = useState(initialForm);
  const [movieId, setMovieId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    async function loadMovie() {
      try {
        const movie = await getMovieById(id);
        if (movie) {
          setMovieId(movie.id_film || movie.id || movie._id || id);
          setForm({
            judul: movie.judul || '',
            tahun_rilis: movie.tahun_rilis?.toString() || '',
            sutradara: movie.sutradara || '',
            sinopsis: movie.sinopsis || '',
            rating: movie.rating?.toString() || '',
            bahasa: movie.bahasa || '',
            cover: movie.cover || ''
          });
        }
      } catch (err) {
        setError(err.info || err.message || 'Gagal memuat data film.');
      } finally {
        setLoading(false);
      }
    }

    loadMovie();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);

    try {
      const updateId = movieId || id;
      await updateMovie(updateId, {
        ...form,
        tahun_rilis: Number(form.tahun_rilis),
        rating: Number(form.rating)
      });
      setMessage('Film berhasil diperbarui.');
      setTimeout(() => router.push(`/movie/${encodeURIComponent(id)}`), 1000);
    } catch (err) {
      setError(err.info || err.message || 'Gagal memperbarui film.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Head>
        <title>Edit Film | PragmataFlix</title>
      </Head>

      <div className={styles.page}>
        <Navbar />
        <main className={styles.main}>
          <Link href={`/movie/${encodeURIComponent(id)}`} className={styles.backLink}>
            ← Kembali ke detail film
          </Link>

          <h1>Edit Film</h1>

          {loading && <p className={styles.feedback}>Memuat data film...</p>}
          {error && <p className={styles.error}>{error}</p>}

          {!loading && (
            <form className={styles.form} onSubmit={handleSubmit}>
              <label>
                Judul
                <input name="judul" value={form.judul} onChange={handleChange} required />
              </label>
              <label>
                Tahun Rilis
                <input name="tahun_rilis" type="number" value={form.tahun_rilis} onChange={handleChange} required />
              </label>
              <label>
                Sutradara
                <input name="sutradara" value={form.sutradara} onChange={handleChange} required />
              </label>
              <label>
                Bahasa
                <input name="bahasa" value={form.bahasa} onChange={handleChange} required />
              </label>
              <label>
                Rating
                <input name="rating" type="number" step="0.1" value={form.rating} onChange={handleChange} required />
              </label>
              <label>
                Cover URL
                <input name="cover" type="url" value={form.cover} onChange={handleChange} required />
              </label>
              <label>
                Sinopsis
                <textarea name="sinopsis" value={form.sinopsis} onChange={handleChange} required />
              </label>
              <button type="submit" disabled={saving}>
                {saving ? 'Menyimpan...' : 'Perbarui Film'}
              </button>
              {message && <p className={styles.success}>{message}</p>}
              {error && <p className={styles.error}>{error}</p>}
            </form>
          )}
        </main>
      </div>
    </>
  );
}
