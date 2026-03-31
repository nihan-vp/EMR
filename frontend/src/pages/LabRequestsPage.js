import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import LabRequestForm from '../components/LabRequestForm';
import { useNavigate } from 'react-router-dom';

const LabRequestsPage = () => {
  const [labRequests, setLabRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editLabRequest, setEditLabRequest] = useState(null);
  const navigate = useNavigate();

  const fetchLabRequests = async () => {
    setLoading(true);
    try {
      const res = await api.get('/labrequests');
      setLabRequests(res.data || []);
    } catch (err) {
      // handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLabRequests();
  }, []);

  const handleEdit = (lab) => {
    setEditLabRequest(lab);
    setShowForm(true);
  };

  const handleDetail = (id) => {
    navigate(`/lab/${id}`);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Lab Requests</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={() => { setEditLabRequest(null); setShowForm(true); }}>New Lab Request</button>
      </div>
      {showForm && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <LabRequestForm labRequest={editLabRequest} onSuccess={() => { setShowForm(false); fetchLabRequests(); }} />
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
              <th className="py-2 px-4 border-b">Test Name</th>
              <th className="py-2 px-4 border-b">Category</th>
              <th className="py-2 px-4 border-b">Priority</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {labRequests.map((l) => (
              <tr key={l._id}>
                <td className="py-2 px-4 border-b">{l.patient?.fullName || ''}</td>
                <td className="py-2 px-4 border-b">{l.testName}</td>
                <td className="py-2 px-4 border-b">{l.category}</td>
                <td className="py-2 px-4 border-b">{l.priority}</td>
                <td className="py-2 px-4 border-b">{l.status}</td>
                <td className="py-2 px-4 border-b flex gap-2">
                  <button className="text-blue-600 underline" onClick={() => handleDetail(l._id)}>View</button>
                  <button className="text-green-600 underline" onClick={() => handleEdit(l)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LabRequestsPage;
