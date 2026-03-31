import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import PrescriptionForm from '../components/PrescriptionForm';
import { useNavigate } from 'react-router-dom';

const PrescriptionsPage = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editPrescription, setEditPrescription] = useState(null);
  const navigate = useNavigate();

  const fetchPrescriptions = async () => {
    setLoading(true);
    try {
      const res = await api.get('/prescriptions');
      setPrescriptions(res.data || []);
    } catch (err) {
      // handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const handleEdit = (pres) => {
    setEditPrescription(pres);
    setShowForm(true);
  };

  const handleDetail = (id) => {
    navigate(`/prescriptions/${id}`);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Prescriptions</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={() => { setEditPrescription(null); setShowForm(true); }}>New Prescription</button>
      </div>
      {showForm && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <PrescriptionForm prescription={editPrescription} onSuccess={() => { setShowForm(false); fetchPrescriptions(); }} />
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
              <th className="py-2 px-4 border-b">Doctor</th>
              <th className="py-2 px-4 border-b">Date</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((p) => (
              <tr key={p._id}>
                <td className="py-2 px-4 border-b">{p.patient?.fullName || ''}</td>
                <td className="py-2 px-4 border-b">{p.doctor?.fullName || ''}</td>
                <td className="py-2 px-4 border-b">{p.prescribedDate?.slice(0,10)}</td>
                <td className="py-2 px-4 border-b">{p.status}</td>
                <td className="py-2 px-4 border-b flex gap-2">
                  <button className="text-blue-600 underline" onClick={() => handleDetail(p._id)}>View</button>
                  <button className="text-green-600 underline" onClick={() => handleEdit(p)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PrescriptionsPage;
