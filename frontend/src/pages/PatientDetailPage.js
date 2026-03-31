import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const PatientDetailPage = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/patients/${id}`).then(res => setPatient(res.data));
  }, [id]);

  if (!patient) return <div>Loading...</div>;

  return (
    <div className="p-8 bg-white rounded shadow max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Patient Details</h2>
      <div><b>Patient ID:</b> {patient.patientId}</div>
      <div><b>Name:</b> {patient.fullName}</div>
      <div><b>Gender:</b> {patient.gender}</div>
      <div><b>Age:</b> {patient.age}</div>
      <div><b>Date of Birth:</b> {patient.dateOfBirth?.slice(0,10)}</div>
      <div><b>Blood Group:</b> {patient.bloodGroup}</div>
      <div><b>Phone:</b> {patient.phone}</div>
      <div><b>Email:</b> {patient.email}</div>
      <div><b>Address:</b> {patient.address}</div>
      <button onClick={() => navigate('/patients')} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Back</button>
    </div>
  );
};

export default PatientDetailPage;
