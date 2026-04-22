const connection = require('../db/connection');

function index(req, res) {
  const query = `SELECT * FROM movies`;
  connection.query(query, (err, result) => {
    if (err) {
      console.error('Errore nel recupero dei film:', err.message);
      return res.status(500).json({ error: 'Errore nel recupero dei film' });
    }
    res.json(result);
  });
}

function show(req, res) {
  const id = Number(req.params.id);

  const query = `
    SELECT
      movies.id AS movie_id,
      movies.title AS movie_title,
      movies.director AS movie_director,
      movies.genre AS movie_genre,
      movies.release_year AS movie_release_year,
      movies.abstract AS movie_abstract,
      movies.image AS movie_image,

      reviews.id AS review_id,
      reviews.movie_id AS review_movie_id,
      reviews.name AS review_name,
      reviews.vote AS review_vote,
      reviews.text AS review_text,
      reviews.created_at AS review_created_at,
      reviews.updated_at AS review_updated_at

    FROM movies
    LEFT JOIN reviews ON reviews.movie_id = movies.id
    WHERE movies.id = ?
  `;

  connection.query(query, [id], (err, rows) => {
    if (err) {
      console.error('Errore nel recupero dei dati:', err.message);
      return res.status(500).json({ error: 'Errore nel recupero dei dati' });
    }

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Film non trovato' });
    }

    // Costruzione oggetto film
    const movie = {
      id: rows[0].movie_id,
      title: rows[0].movie_title,
      director: rows[0].movie_director,
      genre: rows[0].movie_genre,
      release_year: rows[0].movie_release_year,
      abstract: rows[0].movie_abstract,
      image: rows[0].movie_image,
      reviews: rows
        .filter(r => r.review_id !== null)
        .map(r => ({
          id: r.review_id,
          movie_id: r.review_movie_id,
          name: r.review_name,
          vote: r.review_vote,
          text: r.review_text,
          created_at: r.review_created_at,
          updated_at: r.review_updated_at
        }))
    };

    res.json(movie);
  });
}





module.exports = {
  index,
  show
};
