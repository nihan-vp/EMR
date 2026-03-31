import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const BillingDetailPage = () => {
  const { id } = useParams();
  const [billing, setBilling] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/billings/${id}`).then(res => setBilling(res.data));
  }, [id]);

  const handlePrint = () => window.print();

  if (!billing) return <div>Loading...</div>;

  return (
    <div className="p-8 bg-white rounded shadow max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Billing Details</h2>
      <div><b>Patient:</b> {billing.patient?.fullName}</div>
      <div><b>Total:</b> {billing.total}</div>
      <div><b>Status:</b> {billing.paymentStatus}</div>
      <div><b>Method:</b> {billing.paymentMethod}</div>
      <div><b>Invoice:</b> {billing.invoiceNumber}</div>
      <div className="mt-4 flex gap-2">
        <button onClick={handlePrint} className="bg-gray-600 text-white px-4 py-2 rounded">Print</button>
        <button onClick={() => navigate('/billing')} className="bg-blue-600 text-white px-4 py-2 rounded">Back</button>
      </div>
    </div>
  );
};

export default BillingDetailPage;
