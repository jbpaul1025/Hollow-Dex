import { useState, useEffect } from 'react';
import EntryCard from './EntryCard';
import CharmDetails from './CharmDetails';
import ProgressBar from './ProgressBar';
import SearchBar from './SearchBar';
import charmImages from '../data/charmImages';
import './BossList.css';

// Simplified way to pass array from APP (Parent) to CharmList (Child) and then to EntryCard (Grandchild)
function CharmList({ charms }) {
    const [selectedCharm, setSelectedCharm] = useState(null);
    const [search, setSearch] = useState('');
    const [filterType, setFilterType] = useState('');
    const [filterValue, setFilterValue] = useState('');

    // Local storage used to track completion status of charms
    const [collectedCharms, setCollectedCharms] = useState(() => {
        const saved = localStorage.getItem('collectedCharms');
        return saved ? JSON.parse(saved) : [];
    });

    // Updates local storage whenever the collectedCharms state changes
    useEffect(() => {
        localStorage.setItem(
            'collectedCharms',
            JSON.stringify(collectedCharms)
        );
    }, [collectedCharms]);

    // Toggles the completion status of a charm in the collectedCharms state
    function toggleCharm(slug) {
        setCollectedCharms(previous =>
            previous.includes(slug)
                ? previous.filter(id => id !== slug)
                : [...previous, slug]
        );
    }

    // Extracts unique locations, notch costs, and acquisition methods from the charms data to populate the filter options
    const locations = [...new Set(
        charms.map(charm => charm.area?.name).filter(Boolean)
    )].sort();

    // Extracts unique notch costs from the charms data to populate the notch cost filter options
    const notchCosts = [...new Set(
        charms.map(charm => charm.notchCost)
            .filter(cost => typeof cost === 'number')
    )].sort((a, b) => a - b);

    // Extracts unique acquisition methods from the charms data to populate the acquisition method filter options
    const acquisitionMethods = [...new Set(
        charms.map(charm => charm.acquisition).filter(Boolean)
    )].sort();

    // Filters the charms based on search input and selected filter criteria
    let filteredCharms = charms.filter(charm =>
        charm.name.toLowerCase().includes(search.toLowerCase())
    );

    // Applies additional filtering based on the selected filter type and value
    if (filterType === 'location' && filterValue !== '') {
        filteredCharms = filteredCharms.filter(charm =>
            charm.area?.name === filterValue
        );
    }
    else if (filterType === 'completion' && filterValue === 'Obtained') {
        filteredCharms = filteredCharms.filter(charm =>
            collectedCharms.includes(charm.slug)
        );
    }
    else if (filterType === 'completion' && filterValue === 'Not Obtained') {
        filteredCharms = filteredCharms.filter(charm =>
            !collectedCharms.includes(charm.slug)
        );
    }
    else if (filterType === 'notchCost' && filterValue !== '') {
        filteredCharms = filteredCharms.filter(charm =>
            charm.notchCost === Number(filterValue)
        );
    }
    else if (filterType === 'acquisition' && filterValue !== '') {
        filteredCharms = filteredCharms.filter(charm =>
            charm.acquisition === filterValue
        );
    }

    // Counts the number of collected charms to display progress
    const completed = charms.filter(charm =>
        collectedCharms.includes(charm.slug)
    ).length;

    // If a charm is selected, display the CharmDetails component for that charm
    if (selectedCharm) {
        return (
            <CharmDetails
                charm={selectedCharm}
                onBack={() => setSelectedCharm(null)}
            />
        );
    }

    return (
        <>
            <SearchBar
                category="charms"
                search={search}
                setSearch={setSearch}
                filterType={filterType}
                setFilterType={setFilterType}
                filterValue={filterValue}
                setFilterValue={setFilterValue}
                locations={locations}
                notchCosts={notchCosts}
                acquisitionMethods={acquisitionMethods}
            />

            <main className="boss-container">
                {filteredCharms.map((charm) => (
                    <EntryCard
                        key={charm.slug}
                        entry={charm}
                        image={charmImages[charm.slug]}
                        onClick={() => setSelectedCharm(charm)}
                        completed={collectedCharms.includes(charm.slug)}
                        onToggle={() => toggleCharm(charm.slug)}
                        checkboxLabel="Obtained"
                    />
                ))}
            </main>

            <ProgressBar
                completed={completed}
                total={charms.length}
            />
        </>
    );
}

export default CharmList;