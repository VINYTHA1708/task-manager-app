const FILTERS = [
  { label: 'All', value: '' },
  { label: 'Active', value: 'incomplete' },
  { label: 'Completed', value: 'completed' },
];

export default function FilterBar({ current, onChange }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          id={`filter-${f.value || 'all'}`}
          className={`filter-btn${current === f.value ? ' active' : ''}`}
          onClick={() => onChange(f.value)}
          aria-pressed={current === f.value}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
