import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const PrescriptionDetailPage = () => {
  const { id } = useParams();
  const [prescription, setPrescription] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/prescriptions/${id}`).then(res => setPrescription(res.data));
  }, [id]);

  const handlePrint = () => window.print();

  if (!prescription) return <div>Loading...</div>;

  return (
    <div className="p-8 bg-white rounded shadow max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Prescription Details</h2>
      <div><b>Patient:</b> {prescription.patient?.fullName}</div>
      <div><b>Doctor:</b> {prescription.doctor?.fullName}</div>
      <div><b>Date:</b> {prescription.prescribedDate?.slice(0,10)}</div>
      <div><b>Status:</b> {prescription.status}</div>
      <div className="mt-2">
        <b>Medicines:</b>
        <ul className="list-disc ml-6">
          {prescription.medicines?.map((m, idx) => (
            <li key={idx}>{m.medicine?.medicineName || ''} - {m.dosage} - {m.frequency} - {m.duration} - {m.instructions}</li>
          ))}
        </ul>
      </div>
      <div className="mt-2"><b>Notes:</b> {prescription.notes}</div>
      <div className="mt-4 flex gap-2">
        <button onClick={handlePrint} className="bg-gray-600 text-white px-4 py-2 rounded">Print</button>
        <button onClick={() => navigate('/prescriptions')} className="bg-blue-600 text-white px-4 py-2 rounded">Back</button>
      </div>
    </div>
  );
};

export default PrescriptionDetailPage;
