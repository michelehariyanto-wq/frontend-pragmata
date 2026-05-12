const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

async function fetcher(path, options = {}) {
  const requestOptions = {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  };

  const res = await fetch(`${BASE_URL}${path}`, requestOptions);
  const text = await res.text();
  const body = text ? parseJsonOrText(text) : null;

  if (!res.ok) {
    const error = new Error(`API request failed (${res.status})`);
    error.info = body || text;
    error.status = res.status;
    throw error;
  }

  return body;
}

function parseJsonOrText(text) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function normalizeMovies(data) {
  if (Array.isArray(data)) return data;
  if (!data || typeof data !== 'object') return [];
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.movies)) return data.movies;
  if (Array.isArray(data.results)) return data.results;
  if (Array.isArray(data.docs)) return data.docs;
  return [];
}

function normalizeMovie(data) {
  if (!data) return null;
  if (typeof data !== 'object') return null;
  
  if (Array.isArray(data)) {
    return data[0] || null;
  }
  
  if (data.data) {
    if (Array.isArray(data.data)) return data.data[0] || null;
    if (typeof data.data === 'object') return data.data;
  }
  
  if (data.movie && typeof data.movie === 'object') {
    return data.movie;
  }
  
  return data;
}

function normalizeId(movie) {
  if (!movie || typeof movie !== 'object') return null;
  return movie.id_film || movie.id || movie._id;
}

async function tryUpdateMovie(id, movie) {
  try {
    return await fetcher(`/api/movies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(movie)
    });
  } catch (err) {
    if (err.status === 404 || err.status === 405) {
      return await fetcher(`/api/movies/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(movie)
      });
    }
    throw err;
  }
}

async function tryDeleteMovie(id) {
  return await fetcher(`/api/movies/${id}`, {
    method: 'DELETE'
  });
}

export const getMovies = async () => normalizeMovies(await fetcher('/api/movies'));
export const getMovieById = async (id) => normalizeMovie(await fetcher(`/api/movies/${id}`));
export const addMovie = async (movie) => fetcher('/api/movies', {
  method: 'POST',
  body: JSON.stringify(movie)
});
export const updateMovie = async (id, movie) => tryUpdateMovie(id, movie);
export const deleteMovie = async (id) => tryDeleteMovie(id);
