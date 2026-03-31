import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);
  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen p-4">
      <div className="font-bold text-xl mb-8">EMR System</div>
      <nav className="flex flex-col gap-2">
        <NavLink to="/" className="hover:bg-gray-700 px-3 py-2 rounded">Dashboard</NavLink>
        <NavLink to="/patients" className="hover:bg-gray-700 px-3 py-2 rounded">Patients</NavLink>
        <NavLink to="/appointments" className="hover:bg-gray-700 px-3 py-2 rounded">Appointments</NavLink>
        <NavLink to="/prescriptions" className="hover:bg-gray-700 px-3 py-2 rounded">Prescriptions</NavLink>
        <NavLink to="/lab" className="hover:bg-gray-700 px-3 py-2 rounded">Lab</NavLink>
        <NavLink to="/billing" className="hover:bg-gray-700 px-3 py-2 rounded">Billing</NavLink>
        <NavLink to="/pharmacy" className="hover:bg-gray-700 px-3 py-2 rounded">🏥 Pharmacy</NavLink>
        <NavLink to="/notifications" className="hover:bg-gray-700 px-3 py-2 rounded">Notifications</NavLink>
        {user?.role === 'Admin' && <NavLink to="/auditlogs" className="hover:bg-gray-700 px-3 py-2 rounded">Audit Logs</NavLink>}
      </nav>
    </aside>
  );
};

export default Sidebar;
