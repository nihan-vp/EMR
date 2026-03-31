import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const LabRequestDetailPage = () => {
  const { id } = useParams();
  const [labRequest, setLabRequest] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/labrequests/${id}`).then(res => setLabRequest(res.data));
  }, [id]);

  const handlePrint = () => window.print();

  if (!labRequest) return <div>Loading...</div>;

  return (
    <div className="p-8 bg-white rounded shadow max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Lab Request Details</h2>
      <div><b>Patient:</b> {labRequest.patient?.fullName}</div>
      <div><b>Requested By:</b> {labRequest.requestedBy?.fullName}</div>
      <div><b>Test Name:</b> {labRequest.testName}</div>
      <div><b>Category:</b> {labRequest.category}</div>
      <div><b>Priority:</b> {labRequest.priority}</div>
      <div><b>Status:</b> {labRequest.status}</div>
      <div><b>Notes:</b> {labRequest.notes}</div>
      <div className="mt-4 flex gap-2">
        <button onClick={handlePrint} className="bg-gray-600 text-white px-4 py-2 rounded">Print</button>
        <button onClick={() => navigate('/lab')} className="bg-blue-600 text-white px-4 py-2 rounded">Back</button>
      </div>
    </div>
  );
};

export default LabRequestDetailPage;
