import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import AppointmentForm from '../components/AppointmentForm';
import { useNavigate } from 'react-router-dom';

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editAppointment, setEditAppointment] = useState(null);
  const navigate = useNavigate();

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await api.get('/appointments');
      setAppointments(res.data || []);
    } catch (err) {
      // handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleEdit = (appt) => {
    setEditAppointment(appt);
    setShowForm(true);
  };

  const handleDetail = (id) => {
    navigate(`/appointments/${id}`);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Appointments</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={() => { setEditAppointment(null); setShowForm(true); }}>New Appointment</button>
      </div>
      {showForm && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <AppointmentForm appointment={editAppointment} onSuccess={() => { setShowForm(false); fetchAppointments(); }} />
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
              <th className="py-2 px-4 border-b">Doctor</th>
              <th className="py-2 px-4 border-b">Date</th>
              <th className="py-2 px-4 border-b">Time</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a._id}>
                <td className="py-2 px-4 border-b">{a.patient?.fullName || ''}</td>
                <td className="py-2 px-4 border-b">{a.doctor?.fullName || ''}</td>
                <td className="py-2 px-4 border-b">{a.date?.slice(0,10)}</td>
                <td className="py-2 px-4 border-b">{a.time}</td>
                <td className="py-2 px-4 border-b">{a.status}</td>
                <td className="py-2 px-4 border-b flex gap-2">
                  <button className="text-blue-600 underline" onClick={() => handleDetail(a._id)}>View</button>
                  <button className="text-green-600 underline" onClick={() => handleEdit(a)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AppointmentsPage;
