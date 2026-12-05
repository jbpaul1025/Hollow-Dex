import bossImages from '../data/bossImages';
import './BossDetails.css';

function BossDetails({ boss, onBack }) {
    return (
        <div className="boss-details">
            <button onClick={onBack}>Back to Bosses</button>

            <img
                src={bossImages[boss.slug]}
                alt={boss.name}
                className="details-image"
                referrerPolicy="no-referrer"
            />

            <h1>{boss.name}</h1>

            <p>Optional: {boss.optional ? 'Yes' : 'No'}</p>
            <p>HP: {boss.hp?.base}</p>
            <p>Geo: {boss.geo}</p>
            <p>Location: {boss.area?.name}</p>

            <h2>Phases</h2>
            <ul>
                {boss.phases?.map((phase, index) => (
                    <li key={index}>{phase.name}</li>
                ))}
            </ul>

            <h2>Attacks</h2>
            <ul>
                {boss.attacks?.map((attack, index) => (
                    <li key={index}>{attack.name}</li>
                ))}
            </ul>

            <h2>Rewards</h2>
            <ul>
                {boss.rewards?.map((reward, index) => (
                    <li key={index}>{reward}</li>
                ))}
            </ul>

            <h2>Summary</h2>
            <p>{boss.summary}</p>
        </div>
    );
}

export default BossDetails;