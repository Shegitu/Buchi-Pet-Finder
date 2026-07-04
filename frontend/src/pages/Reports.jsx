import { useState } from 'react';
import { generateReport } from '../api/petfinderApi';
import Toast from '../components/Toast';

function todayMinus(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

export default function Reports() {
  const [fromDate, setFromDate] = useState(todayMinus(90));
  const [toDate, setToDate] = useState(todayMinus(0));
  const [report, setReport] = useState(null);
  const [toast, setToast] = useState('');

  async function load() {
    try {
      const data = await generateReport(fromDate, toDate);
      setReport(data);
    } catch (err) {
      setToast('Could not build report');
      setTimeout(() => setToast(''), 3000);
    }
  }

  function renderBars(entries) {
    if (entries.length === 0) return <div className="empty-state">No data in this window.</div>;
    const max = Math.max(...entries.map(([, v]) => v));
    return entries.map(([label, value]) => (
      <div className="bar-row" key={label}>
        <div className="bar-label">{label}</div>
        <div className="bar-track">
          <div className="bar-fill" style={{ width: (value / max) * 100 + '%' }} />
        </div>
        <div className="bar-value">{value}</div>
      </div>
    ));
  }

  return (
    <div>
      <div className="page-title">Shelter Reports</div>
      <div className="page-sub">Adoption trends by animal type and by week.</div>
      <div className="card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'flex-end', marginBottom: 24 }}>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>From</label>
          <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>To</label>
          <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
        </div>
        <button className="btn primary" onClick={load}>Generate Report</button>
      </div>

      {report && (
        <div className="report-grid">
          <div className="card" style={{ padding: 20 }}>
            <div className="pet-title">Adopted Pet Types</div>
            <hr className="divider" />
            {renderBars(Object.entries(report.adoptedPetTypes || {}))}
          </div>
          <div className="card" style={{ padding: 20 }}>
            <div className="pet-title">Weekly Adoption Requests</div>
            <hr className="divider" />
            {renderBars(Object.entries(report.weeklyAdoptionRequests || {}))}
          </div>
        </div>
      )}

      <Toast message={toast} />
    </div>
  );
}
