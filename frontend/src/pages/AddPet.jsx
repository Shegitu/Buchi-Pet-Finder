import { useState } from 'react';
import { createPet } from '../api/petfinderApi';
import Toast from '../components/Toast';

export default function AddPet() {
  const [form, setForm] = useState({
    name: '',
    type: 'Dog',
    gender: 'male',
    size: 'medium',
    age: 'young',
    goodWithChildren: true,
    owner: ''
  });
  const [files, setFiles] = useState([]);
  const [toast, setToast] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      files.forEach(file => data.append('photos', file));
      const result = await createPet(data);
      setToast('Pet filed under record ' + result.petId.slice(0, 8));
      setForm({ name: '', type: 'Dog', gender: 'male', size: 'medium', age: 'young', goodWithChildren: true, owner: '' });
      setFiles([]);
    } catch (err) {
      setToast(err?.response?.data?.message || 'Could not save pet');
    } finally {
      setSubmitting(false);
      setTimeout(() => setToast(''), 3000);
    }
  }

  return (
    <div>
      <div className="page-title">Intake a New Animal</div>
      <div className="page-sub">Every field becomes part of the permanent shelter record.</div>
      <form className="card" style={{ padding: 24, maxWidth: 640 }} onSubmit={submit}>
        <div className="form-grid">
          <div className="field">
            <label>Name</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="field">
            <label>Owner / Intake Source</label>
            <input value={form.owner} onChange={e => setForm({ ...form, owner: e.target.value })} />
          </div>
          <div className="field">
            <label>Type</label>
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
              <option>Dog</option>
              <option>Cat</option>
              <option>Rabbit</option>
              <option>Bird</option>
            </select>
          </div>
          <div className="field">
            <label>Gender</label>
            <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div className="field">
            <label>Size</label>
            <select value={form.size} onChange={e => setForm({ ...form, size: e.target.value })}>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
          <div className="field">
            <label>Age</label>
            <select value={form.age} onChange={e => setForm({ ...form, age: e.target.value })}>
              <option value="baby">Baby</option>
              <option value="young">Young</option>
              <option value="adult">Adult</option>
              <option value="senior">Senior</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label>
            <input
              type="checkbox"
              checked={form.goodWithChildren}
              onChange={e => setForm({ ...form, goodWithChildren: e.target.checked })}
              style={{ marginRight: 8 }}
            />
            Good with children
          </label>
        </div>
        <div className="field">
          <label>Photos</label>
          <input type="file" multiple accept="image/*" onChange={e => setFiles(Array.from(e.target.files))} />
        </div>
        <button type="submit" className="btn primary" disabled={submitting}>
          {submitting ? 'Filing...' : 'File Record'}
        </button>
      </form>
      <Toast message={toast} />
    </div>
  );
}
