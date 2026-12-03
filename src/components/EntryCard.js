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
            />

            <h2>{entry.name}</h2>

            <label
                className="boss-checkbox"
                onClick={(e) => e.stopPropagation()} // Prevents the click event from propagating to the card's onClick handler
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