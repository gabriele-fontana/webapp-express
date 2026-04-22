import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <nav style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
            <Link to="/" style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>MoviesApp</Link>
        </nav>
    )
}
