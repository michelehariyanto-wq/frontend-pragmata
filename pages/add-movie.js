import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import { addMovie } from '../services/api';
import styles from '../styles/Movie.module.css';

const initialForm = {
  judul: '',
  tahun_rilis: '',
  sutradara: '',
  sinopsis: '',
  rating: '',
  bahasa: '',
  cover: ''
};

export default function AddMovie() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const router = useRouter();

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
      await addMovie({
        ...form,
        tahun_rilis: Number(form.tahun_rilis),
        rating: Number(form.rating)
      });
      setMessage('Film berhasil ditambahkan.');
      setForm(initialForm);
      setTimeout(() => router.push('/'), 1200);
    } catch (err) {
      setError(err.message || 'Gagal menambahkan film.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Head>
        <title>Tambah Film | PragmataFlix</title>
      </Head>

      <div className={styles.page}>
        <Navbar />
        <main className={styles.main}>
          <h1>Tambah Film Baru</h1>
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
              {saving ? 'Menyimpan...' : 'Simpan Film'}
            </button>
            {message && <p className={styles.success}>{message}</p>}
            {error && <p className={styles.error}>{error}</p>}
          </form>
        </main>
      </div>
    </>
  );
}
