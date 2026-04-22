export default function ReviewCard({ review }) {
    return (
        <div style={{ borderTop: '1px solid #eee', padding: '8px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>{review.name}</strong>
                <span>⭐ {review.vote}</span>
            </div>
            <p>{review.text}</p>
        </div>
    )
}
