import "../../styles/parent-component/FilterChips.css";

/**
 * Renders a row of pill tabs, each with an optional count, and marks the active one.
 * @param {{id: string, label: string}[]} tabs Tabs in display order.
 * @param {string} activeTab ID of the selected tab.
 * @param {Object<string, number>} counts Optional count shown next to each tab label, keyed by tab ID.
 * @param {function(string): void} onChange Called with the tab ID when a tab is clicked.
 * @param {string} label Accessible name for the tab row.
 * @returns {JSX.Element} The filter chips.
 */
export default function FilterChips({ tabs, activeTab, counts = {}, onChange, label }) {
    return (
        <div className="filter-chips" role="tablist" aria-label={label}>
            {tabs.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`filter-chip ${isActive ? "filter-chip-active" : ""}`}
                        onClick={() => onChange(tab.id)}
                    >
                        {tab.label}
                        {counts[tab.id] !== undefined && <span className="filter-chip-count">{counts[tab.id]}</span>}
                    </button>
                );
            })}
        </div>
    );
}
