import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const BillingForm = ({ onSuccess, billing }) => {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    patient: billing?.patient?._id || '',
    total: billing?.total || '',
    paymentStatus: billing?.paymentStatus || 'unpaid',
    paymentMethod: billing?.paymentMethod || '',
    invoiceNumber: billing?.invoiceNumber || '',
  });

  useEffect(() => {
    api.get('/patients').then(res => setPatients(res.data.patients || []));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (billing) {
        await api.put(`/billings/${billing._id}`, form);
      } else {
        await api.post('/billings', form);
      }
      onSuccess();
    } catch (err) {
      alert('Error saving billing');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <select name="patient" value={form.patient} onChange={handleChange} required className="w-full border px-3 py-2 rounded">
        <option value="">Select Patient</option>
        {patients.map(p => <option key={p._id} value={p._id}>{p.fullName}</option>)}
      </select>
      <input name="total" type="number" value={form.total} onChange={handleChange} placeholder="Total" required className="w-full border px-3 py-2 rounded" />
      <select name="paymentStatus" value={form.paymentStatus} onChange={handleChange} className="w-full border px-3 py-2 rounded">
        <option value="unpaid">Unpaid</option>
        <option value="partially paid">Partially Paid</option>
        <option value="paid">Paid</option>
      </select>
      <input name="paymentMethod" value={form.paymentMethod} onChange={handleChange} placeholder="Payment Method" className="w-full border px-3 py-2 rounded" />
      <input name="invoiceNumber" value={form.invoiceNumber} onChange={handleChange} placeholder="Invoice Number" className="w-full border px-3 py-2 rounded" />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{billing ? 'Update' : 'Create'} Billing</button>
    </form>
  );
};

export default BillingForm;
