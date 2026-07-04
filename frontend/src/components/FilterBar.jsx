const TYPES = ['Dog', 'Cat', 'Rabbit', 'Bird'];
const GENDERS = ['male', 'female'];
const SIZES = ['small', 'medium', 'large'];
const AGES = ['baby', 'young', 'adult', 'senior'];

function PillGroup({ title, options, selected, onToggle }) {
  return (
    <div className="field">
      <label>{title}</label>
      <div className="pill-group">
        {options.map(opt => (
          <span
            key={opt}
            className={'pill' + (selected.includes(opt) ? ' selected' : '')}
            onClick={() => onToggle(opt)}
          >
            {opt}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function FilterBar({ filters, setFilters, onSearch }) {
  function toggle(key, value) {
    setFilters(prev => {
      const current = prev[key];
      const next = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
  }

  return (
    <div className="card" style={{ padding: 20, position: 'sticky', top: 20 }}>
      <div className="page-title" style={{ fontSize: 16 }}>Search Filters</div>
      <hr className="divider" />
      <PillGroup title="Type" options={TYPES} selected={filters.type} onToggle={v => toggle('type', v)} />
      <PillGroup title="Gender" options={GENDERS} selected={filters.gender} onToggle={v => toggle('gender', v)} />
      <PillGroup title="Size" options={SIZES} selected={filters.size} onToggle={v => toggle('size', v)} />
      <PillGroup title="Age" options={AGES} selected={filters.age} onToggle={v => toggle('age', v)} />
      <div className="field">
        <label>
          <input
            type="checkbox"
            checked={filters.goodWithChildren === true}
            onChange={e => setFilters(prev => ({ ...prev, goodWithChildren: e.target.checked ? true : undefined }))}
            style={{ marginRight: 8 }}
          />
          Good with children
        </label>
      </div>
      <div className="field">
        <label>Limit</label>
        <input
          type="number"
          min="1"
          value={filters.limit}
          onChange={e => setFilters(prev => ({ ...prev, limit: Number(e.target.value) }))}
        />
      </div>
      <button className="btn primary" style={{ width: '100%' }} onClick={onSearch}>
        Search Records
      </button>
    </div>
  );
}
