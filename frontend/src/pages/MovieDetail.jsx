import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import ReviewCard from '../components/ReviewCard'

export default function MovieDetail() {
    const { id } = useParams()
    const [movie, setMovie] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`http://localhost:3010/api/movies/${id}`)
            .then(res => res.json())
            .then(data => {
                setMovie(data)
                setLoading(false)
            })
    }, [id])

    if (loading) return <p>Loading movie...</p>
    if (!movie) return <p>Film non trovato.</p>

    return (
        <>
            <img src={`http://localhost:3010/img/${movie.image}`} alt={movie.title} />
            <section>
                <h1>{movie.title} ({movie.release_year})</h1>
                <p><strong>Director:</strong> {movie.director}</p>
                <p>{movie.abstract}</p>

                <h2>Recensioni</h2>
                {movie.reviews?.length > 0
                    ? movie.reviews.map(review => <ReviewCard key={review.id} review={review} />)
                    : <p>Nessuna recensione disponibile.</p>}
            </section>
        </>
        
    )
}
