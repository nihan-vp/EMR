import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const MedicineForm = ({ medicine, onSuccess }) => {
  const [form, setForm] = useState({
    name: '',
    manufacturer: '',
    strength: '',
    form: '',
    stock: 0,
    price: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (medicine) {
      setForm({
        name: medicine.name || '',
        manufacturer: medicine.manufacturer || '',
        strength: medicine.strength || '',
        form: medicine.form || '',
        stock: medicine.stock || 0,
        price: medicine.price || 0,
      });
    }
  }, [medicine]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (medicine && medicine._id) {
        await api.put(`/medicines/${medicine._id}`, form);
      } else {
        await api.post('/medicines', form);
      }
      if (onSuccess) onSuccess();
    } catch (err) {
      setError('Failed to save medicine');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block font-medium">Name</label>
        <input name="name" value={form.name} onChange={handleChange} className="input" required />
      </div>
      <div>
        <label className="block font-medium">Manufacturer</label>
        <input name="manufacturer" value={form.manufacturer} onChange={handleChange} className="input" />
      </div>
      <div>
        <label className="block font-medium">Strength</label>
        <input name="strength" value={form.strength} onChange={handleChange} className="input" />
      </div>
      <div>
        <label className="block font-medium">Form</label>
        <input name="form" value={form.form} onChange={handleChange} className="input" />
      </div>
      <div>
        <label className="block font-medium">Stock</label>
        <input name="stock" type="number" value={form.stock} onChange={handleChange} className="input" />
      </div>
      <div>
        <label className="block font-medium">Price</label>
        <input name="price" type="number" value={form.price} onChange={handleChange} className="input" />
      </div>
      {error && <div className="text-red-600">{error}</div>}
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>
        {loading ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
};

export default MedicineForm;
