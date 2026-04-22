import Navbar from '../components/Navbar'

export default function MainLayout({ children }) {
    return (
        <>
            <Navbar />
            <main style={{ padding: '1rem', maxWidth: 1000, margin: '0 auto' }}>
                {children}
            </main>
        </>
    )
}
