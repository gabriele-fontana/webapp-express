import { Link } from 'react-router-dom'

export default function MovieCard({ movie }) {
    return (
        <article style={{ border: '1px solid #eee', padding: 12, borderRadius: 6 }}>
            <Link to={`/movies/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>{movie.title} ({movie.release_year})</h3>
                <p><strong>Director:</strong> {movie.director}</p>
                <p>{movie.abstract}</p>
            </Link>
        </article>
    )
}
