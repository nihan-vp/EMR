import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import MedicineForm from '../components/MedicineForm';

const MedicinesPage = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editMedicine, setEditMedicine] = useState(null);

  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const res = await api.get('/medicines');
      setMedicines(res.data || []);
    } catch (err) {
      // handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const handleEdit = (medicine) => {
    setEditMedicine(medicine);
    setShowForm(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Pharmacy / Medicines</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={() => { setEditMedicine(null); setShowForm(true); }}>New Medicine</button>
      </div>
      {showForm && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <MedicineForm medicine={editMedicine} onSuccess={() => { setShowForm(false); fetchMedicines(); }} />
          <button className="mt-4 text-sm text-gray-600 underline" onClick={() => setShowForm(false)}>Cancel</button>
        </div>
      )}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Name</th>
              <th className="py-2 px-4 border-b">Manufacturer</th>
              <th className="py-2 px-4 border-b">Strength</th>
              <th className="py-2 px-4 border-b">Form</th>
              <th className="py-2 px-4 border-b">Stock</th>
              <th className="py-2 px-4 border-b">Price</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map((m) => (
              <tr key={m._id}>
                <td className="py-2 px-4 border-b">{m.name}</td>
                <td className="py-2 px-4 border-b">{m.manufacturer}</td>
                <td className="py-2 px-4 border-b">{m.strength}</td>
                <td className="py-2 px-4 border-b">{m.form}</td>
                <td className="py-2 px-4 border-b">{m.stock}</td>
                <td className="py-2 px-4 border-b">{m.price}</td>
                <td className="py-2 px-4 border-b flex gap-2">
                  <button className="text-green-600 underline" onClick={() => handleEdit(m)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MedicinesPage;
