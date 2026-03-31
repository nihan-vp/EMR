import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const AppointmentForm = ({ onSuccess, appointment }) => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patient: appointment?.patient?._id || '',
    doctor: appointment?.doctor?._id || '',
    department: appointment?.department || '',
    date: appointment?.date ? appointment.date.slice(0,10) : '',
    time: appointment?.time || '',
    reason: appointment?.reason || '',
  });

  useEffect(() => {
    api.get('/patients').then(res => setPatients(res.data.patients || []));
    api.get('/users').then(res => setDoctors((res.data || []).filter(u => u.role === 'Doctor')));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (appointment) {
        await api.put(`/appointments/${appointment._id}`, form);
      } else {
        await api.post('/appointments', form);
      }
      onSuccess();
    } catch (err) {
      alert('Error saving appointment');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <select name="patient" value={form.patient} onChange={handleChange} required className="w-full border px-3 py-2 rounded">
        <option value="">Select Patient</option>
        {patients.map(p => <option key={p._id} value={p._id}>{p.fullName}</option>)}
      </select>
      <select name="doctor" value={form.doctor} onChange={handleChange} required className="w-full border px-3 py-2 rounded">
        <option value="">Select Doctor</option>
        {doctors.map(d => <option key={d._id} value={d._id}>{d.fullName}</option>)}
      </select>
      <input name="department" value={form.department} onChange={handleChange} placeholder="Department" required className="w-full border px-3 py-2 rounded" />
      <input type="date" name="date" value={form.date} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
      <input type="time" name="time" value={form.time} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
      <input name="reason" value={form.reason} onChange={handleChange} placeholder="Reason" className="w-full border px-3 py-2 rounded" />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{appointment ? 'Update' : 'Create'} Appointment</button>
    </form>
  );
};

export default AppointmentForm;
