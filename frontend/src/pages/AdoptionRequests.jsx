import { useState } from 'react';
import { getAdoptionRequests } from '../api/petfinderApi';
import Toast from '../components/Toast';

function todayMinus(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

export default function AdoptionRequests() {
  const [fromDate, setFromDate] = useState(todayMinus(30));
  const [toDate, setToDate] = useState(todayMinus(0));
  const [rows, setRows] = useState([]);
  const [toast, setToast] = useState('');
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await getAdoptionRequests(fromDate, toDate);
      setRows(data);
    } catch (err) {
      setToast('Could not load requests');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="page-title">Adoption Requests Ledger</div>
      <div className="page-sub">Filter by the date range the request was filed.</div>
      <div className="card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'flex-end', marginBottom: 24 }}>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>From</label>
          <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>To</label>
          <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
        </div>
        <button className="btn primary" onClick={load}>Pull Records</button>
      </div>

      <div className="card table-wrap">
        {loading ? (
          <div className="empty-state">Pulling requests...</div>
        ) : rows.length === 0 ? (
          <div className="empty-state">No requests filed in this window.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Pet Type</th>
                <th>Gender</th>
                <th>Size</th>
                <th>Age</th>
                <th>Kid Friendly</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={idx}>
                  <td>{r.customerName}</td>
                  <td>{r.customerPhone}</td>
                  <td>{r.type}</td>
                  <td>{r.gender}</td>
                  <td>{r.size}</td>
                  <td>{r.age}</td>
                  <td>{r.goodWithChildren ? 'Yes' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Toast message={toast} />
    </div>
  );
}
