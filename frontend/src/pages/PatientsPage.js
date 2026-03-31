import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import PatientForm from '../components/PatientForm';
import { useNavigate } from 'react-router-dom';

const PatientsPage = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editPatient, setEditPatient] = useState(null);
  const navigate = useNavigate();

  const fetchPatients = async () => {
    setLoading(true);
    try {
      const res = await api.get('/patients');
      setPatients(res.data.patients || []);
    } catch (err) {
      // handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleEdit = (pat) => {
    setEditPatient(pat);
    setShowForm(true);
  };

  const handleDetail = (id) => {
    navigate(`/patients/${id}`);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Patients</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={() => { setEditPatient(null); setShowForm(true); }}>New Patient</button>
      </div>
      {showForm && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <PatientForm patient={editPatient} onSuccess={() => { setShowForm(false); fetchPatients(); }} />
          <button className="mt-4 text-sm text-gray-600 underline" onClick={() => setShowForm(false)}>Cancel</button>
        </div>
      )}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Patient ID</th>
              <th className="py-2 px-4 border-b">Name</th>
              <th className="py-2 px-4 border-b">Gender</th>
              <th className="py-2 px-4 border-b">Age</th>
              <th className="py-2 px-4 border-b">Phone</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p._id}>
                <td className="py-2 px-4 border-b">{p.patientId}</td>
                <td className="py-2 px-4 border-b">{p.fullName}</td>
                <td className="py-2 px-4 border-b">{p.gender}</td>
                <td className="py-2 px-4 border-b">{p.age}</td>
                <td className="py-2 px-4 border-b">{p.phone}</td>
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

export default PatientsPage;
