import React from 'react';
import { useSelector } from 'react-redux';

const DashboardPage = () => {
  const { user } = useSelector((state) => state.auth);
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Welcome, {user?.fullName}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Dashboard cards for each role will go here */}
        <div className="bg-white p-6 rounded shadow">Role: {user?.role}</div>
        <div className="bg-white p-6 rounded shadow">Department: {user?.department}</div>
        <div className="bg-white p-6 rounded shadow">Status: {user?.status}</div>
      </div>
    </div>
  );
};

export default DashboardPage;
