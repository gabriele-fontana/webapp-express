import { useEffect, useState } from 'react'
import MovieCard from '../components/MovieCard'

export default function Home() {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('http://localhost:3010/api/movies')
            .then(res => res.json())
            .then(data => {
                setMovies(data)
                setLoading(false)
            })
    }, [])

    if (loading) return <p>Loading movies...</p>

    return (
        <section>
            <h1>Elenco film</h1>
            <div style={{ display: 'grid', gap: 12 }}>
                {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
            </div>
        </section>
    )
}
