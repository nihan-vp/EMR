import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const LabRequestForm = ({ onSuccess, labRequest }) => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patient: labRequest?.patient?._id || '',
    requestedBy: labRequest?.requestedBy?._id || '',
    testName: labRequest?.testName || '',
    category: labRequest?.category || '',
    priority: labRequest?.priority || 'normal',
    notes: labRequest?.notes || '',
  });

  useEffect(() => {
    api.get('/patients').then(res => setPatients(res.data.patients || []));
    api.get('/users').then(res => setDoctors((res.data || []).filter(u => u.role === 'Doctor')));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (labRequest) {
        await api.put(`/labrequests/${labRequest._id}`, form);
      } else {
        await api.post('/labrequests', form);
      }
      onSuccess();
    } catch (err) {
      alert('Error saving lab request');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <select name="patient" value={form.patient} onChange={handleChange} required className="w-full border px-3 py-2 rounded">
        <option value="">Select Patient</option>
        {patients.map(p => <option key={p._id} value={p._id}>{p.fullName}</option>)}
      </select>
      <select name="requestedBy" value={form.requestedBy} onChange={handleChange} required className="w-full border px-3 py-2 rounded">
        <option value="">Requested By (Doctor)</option>
        {doctors.map(d => <option key={d._id} value={d._id}>{d.fullName}</option>)}
      </select>
      <input name="testName" value={form.testName} onChange={handleChange} placeholder="Test Name" required className="w-full border px-3 py-2 rounded" />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="w-full border px-3 py-2 rounded" />
      <select name="priority" value={form.priority} onChange={handleChange} className="w-full border px-3 py-2 rounded">
        <option value="normal">Normal</option>
        <option value="urgent">Urgent</option>
      </select>
      <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notes" className="w-full border px-3 py-2 rounded" />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{labRequest ? 'Update' : 'Create'} Lab Request</button>
    </form>
  );
};

export default LabRequestForm;
