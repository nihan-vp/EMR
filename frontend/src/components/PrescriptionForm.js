import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const PrescriptionForm = ({ onSuccess, prescription }) => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState({
    patient: prescription?.patient?._id || '',
    doctor: prescription?.doctor?._id || '',
    appointment: prescription?.appointment?._id || '',
    medicines: prescription?.medicines || [{ medicine: '', dosage: '', frequency: '', duration: '', instructions: '' }],
    notes: prescription?.notes || '',
  });

  useEffect(() => {
    api.get('/patients').then(res => setPatients(res.data.patients || []));
    api.get('/users').then(res => setDoctors((res.data || []).filter(u => u.role === 'Doctor')));
    api.get('/medicines').then(res => setMedicines(res.data || []));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleMedicineChange = (idx, e) => {
    const meds = [...form.medicines];
    meds[idx][e.target.name] = e.target.value;
    setForm({ ...form, medicines: meds });
  };

  const addMedicine = () => setForm({ ...form, medicines: [...form.medicines, { medicine: '', dosage: '', frequency: '', duration: '', instructions: '' }] });
  const removeMedicine = idx => setForm({ ...form, medicines: form.medicines.filter((_, i) => i !== idx) });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (prescription) {
        await api.put(`/prescriptions/${prescription._id}`, form);
      } else {
        await api.post('/prescriptions', form);
      }
      onSuccess();
    } catch (err) {
      alert('Error saving prescription');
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
      <div>
        <div className="font-semibold mb-2">Medicines</div>
        {form.medicines.map((m, idx) => (
          <div key={idx} className="flex gap-2 mb-2">
            <select name="medicine" value={m.medicine} onChange={e => handleMedicineChange(idx, e)} required className="border px-2 py-1 rounded">
              <option value="">Select Medicine</option>
              {medicines.map(md => <option key={md._id} value={md._id}>{md.medicineName}</option>)}
            </select>
            <input name="dosage" value={m.dosage} onChange={e => handleMedicineChange(idx, e)} placeholder="Dosage" className="border px-2 py-1 rounded" />
            <input name="frequency" value={m.frequency} onChange={e => handleMedicineChange(idx, e)} placeholder="Frequency" className="border px-2 py-1 rounded" />
            <input name="duration" value={m.duration} onChange={e => handleMedicineChange(idx, e)} placeholder="Duration" className="border px-2 py-1 rounded" />
            <input name="instructions" value={m.instructions} onChange={e => handleMedicineChange(idx, e)} placeholder="Instructions" className="border px-2 py-1 rounded" />
            <button type="button" onClick={() => removeMedicine(idx)} className="text-red-600">X</button>
          </div>
        ))}
        <button type="button" onClick={addMedicine} className="text-blue-600 underline">Add Medicine</button>
      </div>
      <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notes" className="w-full border px-3 py-2 rounded" />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{prescription ? 'Update' : 'Create'} Prescription</button>
    </form>
  );
};

export default PrescriptionForm;
