const FILTERS = [
  { key: 'all', label: 'Все' },
  { key: 'active', label: 'Активные' },
  { key: 'done', label: 'Выполненные' },
]

export default function TaskFilter({ activeFilter, onChange }) {
  return (
    <div className="filter-row" role="group" aria-label="Фильтр задач">
      {FILTERS.map((filter) => (
        <button
          key={filter.key}
          type="button"
          className={`filter-btn ${activeFilter === filter.key ? 'filter-btn--active' : ''}`}
          onClick={() => onChange(filter.key)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
