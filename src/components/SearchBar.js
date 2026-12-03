import './SearchBar.css';

function SearchBar({
    search,
    setSearch,
    filterType,
    setFilterType,
    filterValue,
    setFilterValue,
    locations,
    category = 'bosses',
    notchCosts = [],
    acquisitionMethods = []
}) {
    const bossFilters = {
        location: locations,
        completion: ['Defeated', 'Not Defeated'],
        optional: ['Required', 'Optional'],
    };

    const charmFilters = {
        location: locations,
        completion: ['Obtained', 'Not Obtained'],
        notchCost: notchCosts,
        acquisition: acquisitionMethods
    };

    const filterOptions = category === 'bosses'
        ? bossFilters
        : charmFilters;

    return (
        <div className="search-controls">
            <input
                type="text"
                placeholder={category === 'bosses'
                    ? 'Search for a boss...'
                    : 'Search for a charm...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)} // Updates the search state as the user types in the search input
            />

            <div className="filter-controls">
                <select
                    value={filterType}
                    onChange={(e) => {
                        setFilterType(e.target.value); // Updates the filter type state when the user selects a different filter type
                        setFilterValue('');
                    }}
                >
                    <option value="">Filter By</option>
                    <option value="location">Location</option>
                    <option value="completion">Completion Status</option>

                    {category === 'bosses' ? (
                        <option value="optional">Optional</option>
                    ) : (
                        <>
                            <option value="notchCost">Notch Cost</option>
                            <option value="acquisition">Acquisition Method</option>
                        </>
                    )}
                </select>

                <select
                    value={filterValue}
                    onChange={(e) => setFilterValue(e.target.value)}
                    disabled={filterType === ''}
                >
                    <option value="">All</option>

                    {filterOptions[filterType]?.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}

export default SearchBar;