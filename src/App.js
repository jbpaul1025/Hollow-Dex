import { useState, useEffect } from 'react';
import BossList from './components/BossList';
import CharmList from './components/CharmList';
import bossImages from './data/bossImages';
import charmImages from './data/charmImages';
import './App.css';

const API_URL = 'https://hallownest-api.vercel.app/api/v1';

// Extracts boss names from the bossImages object and charm names from the charmImages object to create arrays of slugs for fetching data.
const bossSlugs = Object.keys(bossImages);
const charmSlugs = Object.keys(charmImages);

// Fetches data for bosses or charms based on the provided type and slugs, and updates the state with the fetched entries.
async function fetchEntries(type, slugs, setEntries) {
    const data = await Promise.all(
        slugs.map(async (slug) => {
            const response = await fetch(
                `${API_URL}/${type}/${slug}`
            );

            if (!response.ok) {
                throw new Error(`Failed to fetch ${slug}`);
            }

            return response.json();
        })
    );

    setEntries(data);
}

function App() {
    // State variables for bosses, charms, and the selected category (bosses or charms).
    const [bosses, setBosses] = useState([]);
    const [charms, setCharms] = useState([]);
    const [category, setCategory] = useState('bosses');

    // Fetches boss and charm data when the component mounts and updates the state with the fetched data.
    useEffect(() => {
        fetchEntries('boss', bossSlugs, setBosses).catch(console.error);
        fetchEntries('charm', charmSlugs, setCharms).catch(console.error);
    }, []);

    return (
        <div className="app">
            <h1>Hollow-Dex</h1>

            <div className="category-controls">
                <button
                    onClick={() => setCategory('bosses')}
                    className={category === 'bosses' ? 'active' : ''}
                >Bosses</button>

                <button
                    onClick={() => setCategory('charms')}
                    className={category === 'charms' ? 'active' : ''}
                >Charms</button>
            </div>

            <h2 className="compendium-title">
                {category === 'bosses'
                    ? 'Boss Compendium'
                    : 'Charm Compendium'}
            </h2>

            {category === 'bosses'
                ? <BossList bosses={bosses} />
                : <CharmList charms={charms} />
            }
        </div>
    );
}

export default App;