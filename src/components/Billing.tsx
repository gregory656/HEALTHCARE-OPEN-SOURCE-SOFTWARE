import React, { useState } from 'react';
import type { Invoice, Patient, Payment, Activity } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';

interface BillingProps {
  patients: Patient[];
  invoices: Invoice[];
  setInvoices: (invoices: Invoice[] | ((prev: Invoice[]) => Invoice[])) => void;
  payments: Payment[];
  setPayments: (payments: Payment[] | ((prev: Payment[]) => Payment[])) => void;
  activities: Activity[];
  setActivities: (activities: Activity[] | ((prev: Activity[]) => Activity[])) => void;
}

const Billing: React.FC<BillingProps> = ({
  patients,
  invoices,
  setInvoices,
  payments,
  setPayments,
  setActivities
}) => {
  const [formData, setFormData] = useState({
    patientId: '',
    consultationFee: '',
    medicineCharges: '',
    otherServices: '',
  });
  const [paymentAmount, setPaymentAmount] = useState('');
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateInvoice = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.patientId) newErrors.patientId = 'Patient is required';
    if (!formData.consultationFee || isNaN(Number(formData.consultationFee)) || Number(formData.consultationFee) < 0) newErrors.consultationFee = 'Valid consultation fee is required';
    if (!formData.medicineCharges || isNaN(Number(formData.medicineCharges)) || Number(formData.medicineCharges) < 0) newErrors.medicineCharges = 'Valid medicine charges are required';
    if (!formData.otherServices || isNaN(Number(formData.otherServices)) || Number(formData.otherServices) < 0) newErrors.otherServices = 'Valid other services amount is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateInvoice()) return;

    const consultationFee = Number(formData.consultationFee);
    const medicineCharges = Number(formData.medicineCharges);
    const otherServices = Number(formData.otherServices);
    const total = consultationFee + medicineCharges + otherServices;

    const newInvoice: Invoice = {
      id: uuidv4(),
      patientId: formData.patientId,
      consultationFee,
      medicineCharges,
      otherServices,
      total,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    setInvoices(prev => [...prev, newInvoice]);

    // Reset form
    setFormData({
      patientId: '',
      consultationFee: '',
      medicineCharges: '',
      otherServices: '',
    });
  };

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoiceId || !paymentAmount || isNaN(Number(paymentAmount)) || Number(paymentAmount) <= 0) return;

    const invoice = invoices.find(i => i.id === selectedInvoiceId);
    if (!invoice) return;

    const newPayment: Payment = {
      id: uuidv4(),
      invoiceId: selectedInvoiceId,
      amount: Number(paymentAmount),
      date: new Date().toISOString(),
    };

    setPayments(prev => [...prev, newPayment]);

    // Update invoice status if fully paid
    const totalPaid = payments.filter(p => p.invoiceId === selectedInvoiceId).reduce((sum, p) => sum + p.amount, 0) + Number(paymentAmount);
    if (totalPaid >= invoice.total) {
      setInvoices(prev => prev.map(i => i.id === selectedInvoiceId ? { ...i, status: 'Paid' } : i));

      const activity: Activity = {
        id: uuidv4(),
        type: 'payment_recorded',
        description: `Payment recorded for invoice ${invoice.id}`,
        timestamp: new Date().toISOString(),
      };
      setActivities(prev => [...prev, activity]);
    }

    setPaymentAmount('');
    setSelectedInvoiceId('');
  };

  const getPatientName = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    return patient ? patient.fullName : 'Unknown Patient';
  };

  const getInvoiceTotalPaid = (invoiceId: string) => {
    return payments.filter(p => p.invoiceId === invoiceId).reduce((sum, p) => sum + p.amount, 0);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px' }}>Billing & Payments</h2>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '400px' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '15px' }}>Create New Invoice</h3>
          <form onSubmit={handleCreateInvoice} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Patient</label>
              <select
                name="patientId"
                value={formData.patientId}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select Patient</option>
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>{patient.fullName}</option>
                ))}
              </select>
              {errors.patientId && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.patientId}</span>}
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Consultation Fee</label>
              <input
                type="number"
                name="consultationFee"
                value={formData.consultationFee}
                onChange={handleChange}
                step="0.01"
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              {errors.consultationFee && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.consultationFee}</span>}
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Medicine Charges</label>
              <input
                type="number"
                name="medicineCharges"
                value={formData.medicineCharges}
                onChange={handleChange}
                step="0.01"
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              {errors.medicineCharges && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.medicineCharges}</span>}
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Other Services</label>
              <input
                type="number"
                name="otherServices"
                value={formData.otherServices}
                onChange={handleChange}
                step="0.01"
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              {errors.otherServices && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.otherServices}</span>}
            </div>
            <div>
              <strong>Total: ${(
                Number(formData.consultationFee || 0) +
                Number(formData.medicineCharges || 0) +
                Number(formData.otherServices || 0)
              ).toFixed(2)}</strong>
            </div>
            <button
              type="submit"
              style={{
                padding: '10px 20px',
                backgroundColor: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              Create Invoice
            </button>
          </form>
        </div>

        <div style={{ flex: 1, minWidth: '400px' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '15px' }}>Record Payment</h3>
          <form onSubmit={handleRecordPayment} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Invoice</label>
              <select
                value={selectedInvoiceId}
                onChange={(e) => setSelectedInvoiceId(e.target.value)}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select Invoice</option>
                {invoices.filter(i => i.status === 'Pending').map(invoice => (
                  <option key={invoice.id} value={invoice.id}>
                    Invoice {invoice.id.slice(-8)} - {getPatientName(invoice.patientId)} - ${invoice.total.toFixed(2)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Payment Amount</label>
              <input
                type="number"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                step="0.01"
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <button
              type="submit"
              style={{
                padding: '10px 20px',
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              Record Payment
            </button>
          </form>
        </div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '15px' }}>Invoices</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', border: '1px solid #ddd' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9f9f9' }}>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Invoice ID</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Patient</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Total</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Paid</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {invoices.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '12px', textAlign: 'center', color: '#666' }}>No invoices found</td>
                </tr>
              ) : (
                invoices.map((invoice) => (
                  <tr key={invoice.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>{invoice.id.slice(-8)}</td>
                    <td style={{ padding: '12px' }}>{getPatientName(invoice.patientId)}</td>
                    <td style={{ padding: '12px' }}>${invoice.total.toFixed(2)}</td>
                    <td style={{ padding: '12px' }}>${getInvoiceTotalPaid(invoice.id).toFixed(2)}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ color: invoice.status === 'Paid' ? 'green' : 'orange' }}>{invoice.status}</span>
                    </td>
                    <td style={{ padding: '12px' }}>{format(new Date(invoice.createdAt), 'MMM dd, yyyy')}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '15px' }}>Payment History</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', border: '1px solid #ddd' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9f9f9' }}>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Invoice ID</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Patient</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Amount</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ padding: '12px', textAlign: 'center', color: '#666' }}>No payments recorded</td>
                </tr>
              ) : (
                payments.map((payment) => {
                  const invoice = invoices.find(i => i.id === payment.invoiceId);
                  return (
                    <tr key={payment.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '12px' }}>{payment.invoiceId.slice(-8)}</td>
                      <td style={{ padding: '12px' }}>{invoice ? getPatientName(invoice.patientId) : 'Unknown'}</td>
                      <td style={{ padding: '12px' }}>${payment.amount.toFixed(2)}</td>
                      <td style={{ padding: '12px' }}>{format(new Date(payment.date), 'MMM dd, yyyy')}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Billing;