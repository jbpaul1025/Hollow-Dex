import './BossCard.css';

function EntryCard({
    entry,
    image,
    onClick,
    completed,
    onToggle,
    checkboxLabel
}) {
    return (
        <div
            className={`boss-card ${completed ? 'completed' : ''}`}
            onClick={onClick}
        >
            <img
                src={image}
                alt={entry.name}
                className="boss-image"
                referrerPolicy="no-referrer"
            />

            <h2>{entry.name}</h2>

            <label
                className="boss-checkbox"
                onClick={(e) => e.stopPropagation()}
            >
                <input
                    type="checkbox"
                    checked={completed}
                    onChange={onToggle}
                />
                {checkboxLabel}
            </label>
        </div>
    );
}

export default EntryCard;