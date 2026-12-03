import { useState, useEffect } from 'react';
import EntryCard from './EntryCard';
import BossDetails from './BossDetails';
import ProgressBar from './ProgressBar';
import SearchBar from './SearchBar';
import bossImages from '../data/bossImages';
import './BossList.css';

// Simplified way to pass array from APP (Parent) to BossList (Child) and then to EntryCard (Grandchild)
function BossList({ bosses }) {
    const [selectedBoss, setSelectedBoss] = useState(null);
    const [search, setSearch] = useState('');
    const [filterType, setFilterType] = useState('');
    const [filterValue, setFilterValue] = useState('');

    // Local storage used to track completion status of bosses
    const [defeatedBosses, setDefeatedBosses] = useState(() => {
        const saved = localStorage.getItem('defeatedBosses');
        return saved ? JSON.parse(saved) : [];
    });

    // Updates local storage whenever the defeatedBosses state changes
    useEffect(() => {
        localStorage.setItem(
            'defeatedBosses',
            JSON.stringify(defeatedBosses)
        );
    }, [defeatedBosses]);

    // Toggles the completion status of a boss in the defeatedBosses state
    function toggleBoss(slug) {
        setDefeatedBosses(previous =>
            previous.includes(slug)
                ? previous.filter(id => id !== slug)
                : [...previous, slug]
        );
    }
    
    // Extracts unique locations from the bosses data to populate the location filter options
    const locations = [...new Set(
        bosses.map(boss => boss.area?.name).filter(Boolean)
    )].sort();

    // Filters the bosses based on search input and selected filter criteria
    let filteredBosses = bosses.filter(boss =>
        boss.name.toLowerCase().includes(search.toLowerCase())
    );

    // Applies additional filtering based on the selected filter type and value
    if (filterType === 'location' && filterValue !== '') {
        filteredBosses = filteredBosses.filter(boss =>
            boss.area?.name === filterValue
        );
    }
    else if (filterType === 'completion' && filterValue === 'Defeated') {
        filteredBosses = filteredBosses.filter(boss =>
            defeatedBosses.includes(boss.slug)
        );
    }
    else if (filterType === 'completion' && filterValue === 'Not Defeated') {
        filteredBosses = filteredBosses.filter(boss =>
            !defeatedBosses.includes(boss.slug)
        );
    }
    else if (filterType === 'optional' && filterValue === 'Required') {
        filteredBosses = filteredBosses.filter(boss =>
            boss.optional === false
        );
    }
    else if (filterType === 'optional' && filterValue === 'Optional') {
        filteredBosses = filteredBosses.filter(boss =>
            boss.optional === true
        );
    }

    // Counts the number of defeated bosses to display progress
    const completed = bosses.filter(boss =>
        defeatedBosses.includes(boss.slug)
    ).length;

    // If a boss is selected, display the BossDetails component for that boss
    if (selectedBoss) {
        return (
            <BossDetails
                boss={selectedBoss}
                onBack={() => setSelectedBoss(null)}
            />
        );
    }

    return (
        <>
            <SearchBar
                search={search}
                setSearch={setSearch}
                filterType={filterType}
                setFilterType={setFilterType}
                filterValue={filterValue}
                setFilterValue={setFilterValue}
                locations={locations}
            />

            <main className="boss-container">
                {filteredBosses.map((boss) => (
                    <EntryCard
                        key={boss.slug}
                        entry={boss}
                        image={bossImages[boss.slug]}
                        onClick={() => setSelectedBoss(boss)}
                        completed={defeatedBosses.includes(boss.slug)}
                        onToggle={() => toggleBoss(boss.slug)}
                        checkboxLabel="Defeated"
                    />
                ))}
            </main>

            <ProgressBar
                completed={completed}
                total={bosses.length}
            />
        </>
    );
}

export default BossList;