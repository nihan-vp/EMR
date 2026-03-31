import React, { useState } from 'react';
import api from '../api/axios';

const PatientForm = ({ onSuccess, patient }) => {
  const [form, setForm] = useState({
    fullName: patient?.fullName || '',
    gender: patient?.gender || '',
    age: patient?.age || '',
    dateOfBirth: patient?.dateOfBirth ? patient.dateOfBirth.slice(0,10) : '',
    bloodGroup: patient?.bloodGroup || '',
    phone: patient?.phone || '',
    email: patient?.email || '',
    address: patient?.address || '',
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (patient) {
        await api.put(`/patients/${patient._id}`, form);
      } else {
        await api.post('/patients', form);
      }
      onSuccess();
    } catch (err) {
      alert('Error saving patient');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name" required className="w-full border px-3 py-2 rounded" />
      <select name="gender" value={form.gender} onChange={handleChange} required className="w-full border px-3 py-2 rounded">
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>
      <input name="age" type="number" value={form.age} onChange={handleChange} placeholder="Age" required className="w-full border px-3 py-2 rounded" />
      <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
      <input name="bloodGroup" value={form.bloodGroup} onChange={handleChange} placeholder="Blood Group" className="w-full border px-3 py-2 rounded" />
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required className="w-full border px-3 py-2 rounded" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full border px-3 py-2 rounded" />
      <input name="address" value={form.address} onChange={handleChange} placeholder="Address" className="w-full border px-3 py-2 rounded" />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{patient ? 'Update' : 'Create'} Patient</button>
    </form>
  );
};

export default PatientForm;
