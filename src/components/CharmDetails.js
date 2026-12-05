import charmImages from '../data/charmImages';
import './BossDetails.css';

function CharmDetails({ charm, onBack }) {
    return (
        <div className="boss-details">
            <button onClick={onBack}>Back to Charms</button>

            <img
                src={charmImages[charm.slug]}
                alt={charm.name}
                className="details-image"
                referrerPolicy="no-referrer"
            />

            <h1>{charm.name}</h1>

            <p>Notch Cost: {charm.notchCost}</p>
            <p>Cost: {charm.cost ?? 'N/A'}</p>
            <p>Location: {charm.area?.name}</p>

            <h2>Effect</h2>
            <p>{charm.effect}</p>
        </div>
    );
}

export default CharmDetails;