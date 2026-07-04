import { useEffect, useState } from 'react';
import FilterBar from '../components/FilterBar';
import PetCard from '../components/PetCard';
import Toast from '../components/Toast';
import { searchPets, addCustomer, adoptPet } from '../api/petfinderApi';

const defaultFilters = {
  type: [],
  gender: [],
  size: [],
  age: [],
  goodWithChildren: undefined,
  limit: 12
};

export default function Home() {
  const [filters, setFilters] = useState(defaultFilters);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');
  const [modalPet, setModalPet] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '' });

  async function runSearch() {
    setLoading(true);
    try {
      const results = await searchPets(filters);
      setPets(results);
    } catch (err) {
      setToast('Could not load records');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    runSearch();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  async function submitAdoption(e) {
    e.preventDefault();
    if (!form.name || !form.phone) {
      setToast('Name and phone are required');
      return;
    }
    try {
      const customer = await addCustomer(form);
      await adoptPet({ customerId: customer.customerId, petId: modalPet.petId });
      setToast('Adoption request filed');
      setModalPet(null);
      setForm({ name: '', phone: '' });
    } catch (err) {
      setToast(err?.response?.data?.message || 'Could not file request');
    }
  }

  return (
    <div>
      <div className="hero">
        <h1>Find your new best friend 🐶🐱</h1>
        <p>Browse animals from our shelter and our partner network, filter by what fits your home, and start an adoption in minutes.</p>
      </div>
      <div className="layout">
        <FilterBar filters={filters} setFilters={setFilters} onSearch={runSearch} />
        <div>
          {loading ? (
            <div className="empty-state">Retrieving records...</div>
          ) : pets.length === 0 ? (
            <div className="empty-state">No animals match these filters yet. Try widening your search.</div>
          ) : (
            <div className="pet-grid">
              {pets.map(pet => (
                <PetCard key={pet.petId} pet={pet} onAdopt={setModalPet} />
              ))}
            </div>
          )}
        </div>
      </div>

      {modalPet && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(31,42,51,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 40
          }}
          onClick={() => setModalPet(null)}
        >
          <div className="card" style={{ padding: 24, width: 360 }} onClick={e => e.stopPropagation()}>
            <div className="page-title" style={{ fontSize: 18 }}>Adopt this {modalPet.type}</div>
            <div className="page-sub">Fill in your details to file the request.</div>
            <form onSubmit={submitAdoption}>
              <div className="field">
                <label>Full Name</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="field">
                <label>Phone</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn primary" style={{ flex: 1 }}>File Request</button>
                <button type="button" className="btn" onClick={() => setModalPet(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Toast message={toast} />
    </div>
  );
}
