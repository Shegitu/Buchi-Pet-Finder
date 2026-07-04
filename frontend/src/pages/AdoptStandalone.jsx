import { useState } from 'react';
import { addCustomer, adoptPet } from '../api/petfinderApi';
import Toast from '../components/Toast';

export default function AdoptStandalone() {
  const [customerForm, setCustomerForm] = useState({ name: '', phone: '' });
  const [petId, setPetId] = useState('');
  const [toast, setToast] = useState('');
  const [result, setResult] = useState(null);

  async function submit(e) {
    e.preventDefault();
    try {
      const customer = await addCustomer(customerForm);
      const adoption = await adoptPet({ customerId: customer.customerId, petId });
      setResult({ customerId: customer.customerId, adoptionId: adoption.adoptionId });
      setToast('Request filed');
    } catch (err) {
      setToast(err?.response?.data?.message || 'Could not file request');
    } finally {
      setTimeout(() => setToast(''), 3000);
    }
  }

  return (
    <div>
      <div className="page-title">Direct Adoption Filing</div>
      <div className="page-sub">Use this if you already know the shelter record ID for the animal.</div>
      <form className="card" style={{ padding: 24, maxWidth: 480 }} onSubmit={submit}>
        <div className="field">
          <label>Full Name</label>
          <input value={customerForm.name} onChange={e => setCustomerForm({ ...customerForm, name: e.target.value })} />
        </div>
        <div className="field">
          <label>Phone</label>
          <input value={customerForm.phone} onChange={e => setCustomerForm({ ...customerForm, phone: e.target.value })} />
        </div>
        <div className="field">
          <label>Pet Record ID</label>
          <input value={petId} onChange={e => setPetId(e.target.value)} placeholder="uuid from the ledger" />
        </div>
        <button type="submit" className="btn primary">File Request</button>
      </form>

      {result && (
        <div className="card" style={{ padding: 20, marginTop: 20, maxWidth: 480 }}>
          <div className="pet-title">Confirmation</div>
          <hr className="divider" />
          <div className="pet-meta">Customer ID: {result.customerId}</div>
          <div className="pet-meta">Adoption ID: {result.adoptionId}</div>
        </div>
      )}

      <Toast message={toast} />
    </div>
  );
}
