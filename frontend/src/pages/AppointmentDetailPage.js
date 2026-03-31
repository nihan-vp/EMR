import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const AppointmentDetailPage = () => {
  const { id } = useParams();
  const [appointment, setAppointment] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/appointments/${id}`).then(res => setAppointment(res.data));
  }, [id]);

  const markCompleted = async () => {
    await api.put(`/appointments/${id}`, { status: 'completed' });
    setAppointment({ ...appointment, status: 'completed' });
  };

  const handlePrint = () => window.print();

  if (!appointment) return <div>Loading...</div>;

  return (
    <div className="p-8 bg-white rounded shadow max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Appointment Details</h2>
      <div><b>Patient:</b> {appointment.patient?.fullName}</div>
      <div><b>Doctor:</b> {appointment.doctor?.fullName}</div>
      <div><b>Date:</b> {appointment.date?.slice(0,10)}</div>
      <div><b>Time:</b> {appointment.time}</div>
      <div><b>Status:</b> {appointment.status}</div>
      <div className="mt-4 flex gap-2">
        {appointment.status !== 'completed' && (
          <button onClick={markCompleted} className="bg-green-600 text-white px-4 py-2 rounded">Mark Completed</button>
        )}
        <button onClick={handlePrint} className="bg-gray-600 text-white px-4 py-2 rounded">Print</button>
        <button onClick={() => navigate('/appointments')} className="bg-blue-600 text-white px-4 py-2 rounded">Back</button>
      </div>
    </div>
  );
};

export default AppointmentDetailPage;
