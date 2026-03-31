import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';


import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PatientsPage from './pages/PatientsPage';
import PatientDetailPage from './pages/PatientDetailPage';
import AppointmentsPage from './pages/AppointmentsPage';
import AppointmentDetailPage from './pages/AppointmentDetailPage';
import PrescriptionsPage from './pages/PrescriptionsPage';
import PrescriptionDetailPage from './pages/PrescriptionDetailPage';
import LabRequestsPage from './pages/LabRequestsPage';
import LabRequestDetailPage from './pages/LabRequestDetailPage';
import BillingPage from './pages/BillingPage';
import BillingDetailPage from './pages/BillingDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './routes/ProtectedRoute';
import MainLayout from './layouts/MainLayout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute><MainLayout><DashboardPage /></MainLayout></ProtectedRoute>} path="/" />
        <Route element={<ProtectedRoute><MainLayout><PatientsPage /></MainLayout></ProtectedRoute>} path="/patients" />
        <Route element={<ProtectedRoute><MainLayout><PatientDetailPage /></MainLayout></ProtectedRoute>} path="/patients/:id" />
        <Route element={<ProtectedRoute><MainLayout><AppointmentsPage /></MainLayout></ProtectedRoute>} path="/appointments" />
        <Route element={<ProtectedRoute><MainLayout><AppointmentDetailPage /></MainLayout></ProtectedRoute>} path="/appointments/:id" />
        <Route element={<ProtectedRoute><MainLayout><PrescriptionsPage /></MainLayout></ProtectedRoute>} path="/prescriptions" />
        <Route element={<ProtectedRoute><MainLayout><PrescriptionDetailPage /></MainLayout></ProtectedRoute>} path="/prescriptions/:id" />
        <Route element={<ProtectedRoute><MainLayout><LabRequestsPage /></MainLayout></ProtectedRoute>} path="/lab" />
        <Route element={<ProtectedRoute><MainLayout><LabRequestDetailPage /></MainLayout></ProtectedRoute>} path="/lab/:id" />
        <Route element={<ProtectedRoute><MainLayout><BillingPage /></MainLayout></ProtectedRoute>} path="/billing" />
        <Route element={<ProtectedRoute><MainLayout><BillingDetailPage /></MainLayout></ProtectedRoute>} path="/billing/:id" />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;
