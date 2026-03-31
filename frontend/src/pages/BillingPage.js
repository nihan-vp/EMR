import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import BillingForm from '../components/BillingForm';
import { useNavigate } from 'react-router-dom';

const BillingPage = () => {
  const [billings, setBillings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editBilling, setEditBilling] = useState(null);
  const navigate = useNavigate();

  const fetchBillings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/billings');
      setBillings(res.data || []);
    } catch (err) {
      // handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBillings();
  }, []);

  const handleEdit = (bill) => {
    setEditBilling(bill);
    setShowForm(true);
  };

  const handleDetail = (id) => {
    navigate(`/billing/${id}`);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Billing</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={() => { setEditBilling(null); setShowForm(true); }}>New Billing</button>
      </div>
      {showForm && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <BillingForm billing={editBilling} onSuccess={() => { setShowForm(false); fetchBillings(); }} />
          <button className="mt-4 text-sm text-gray-600 underline" onClick={() => setShowForm(false)}>Cancel</button>
        </div>
      )}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Patient</th>
              <th className="py-2 px-4 border-b">Total</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Method</th>
              <th className="py-2 px-4 border-b">Invoice</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {billings.map((b) => (
              <tr key={b._id}>
                <td className="py-2 px-4 border-b">{b.patient?.fullName || ''}</td>
                <td className="py-2 px-4 border-b">{b.total}</td>
                <td className="py-2 px-4 border-b">{b.paymentStatus}</td>
                <td className="py-2 px-4 border-b">{b.paymentMethod}</td>
                <td className="py-2 px-4 border-b">{b.invoiceNumber}</td>
                <td className="py-2 px-4 border-b flex gap-2">
                  <button className="text-blue-600 underline" onClick={() => handleDetail(b._id)}>View</button>
                  <button className="text-green-600 underline" onClick={() => handleEdit(b)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BillingPage;
