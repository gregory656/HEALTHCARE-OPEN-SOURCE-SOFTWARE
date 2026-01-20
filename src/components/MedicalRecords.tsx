import React, { useState } from 'react';
import type { MedicalRecord, Patient } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';

interface MedicalRecordsProps {
  patients: Patient[];
  records: MedicalRecord[];
  setRecords: (records: MedicalRecord[] | ((prev: MedicalRecord[]) => MedicalRecord[])) => void;
}

const MedicalRecords: React.FC<MedicalRecordsProps> = ({ patients, records, setRecords }) => {
  const [formData, setFormData] = useState({
    patientId: '',
    symptoms: '',
    diagnosis: '',
    prescribedMedicines: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.patientId) newErrors.patientId = 'Patient is required';
    if (!formData.symptoms.trim()) newErrors.symptoms = 'Symptoms are required';
    if (!formData.diagnosis.trim()) newErrors.diagnosis = 'Diagnosis is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newRecord: MedicalRecord = {
      id: uuidv4(),
      patientId: formData.patientId,
      date: new Date().toISOString(),
      symptoms: formData.symptoms,
      diagnosis: formData.diagnosis,
      prescribedMedicines: formData.prescribedMedicines.split(',').map(m => m.trim()).filter(m => m),
    };

    setRecords(prev => [...prev, newRecord]);

    // Reset form
    setFormData({
      patientId: '',
      symptoms: '',
      diagnosis: '',
      prescribedMedicines: '',
    });
  };

  const getPatientName = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    return patient ? patient.fullName : 'Unknown Patient';
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px' }}>Medical Records</h2>

      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '15px' }}>Add New Record</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '600px' }}>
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
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Symptoms</label>
            <textarea
              name="symptoms"
              value={formData.symptoms}
              onChange={handleChange}
              rows={3}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            {errors.symptoms && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.symptoms}</span>}
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Diagnosis</label>
            <textarea
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              rows={3}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            {errors.diagnosis && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.diagnosis}</span>}
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Prescribed Medicines (comma-separated)</label>
            <input
              type="text"
              name="prescribedMedicines"
              value={formData.prescribedMedicines}
              onChange={handleChange}
              placeholder="e.g., Aspirin, Paracetamol"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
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
            Add Record
          </button>
        </form>
      </div>

      <div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '15px' }}>Records History</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', border: '1px solid #ddd' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9f9f9' }}>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Date</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Patient</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Symptoms</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Diagnosis</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Medicines</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: '12px', textAlign: 'center', color: '#666' }}>No records found</td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>{format(new Date(record.date), 'MMM dd, yyyy')}</td>
                    <td style={{ padding: '12px' }}>{getPatientName(record.patientId)}</td>
                    <td style={{ padding: '12px' }}>{record.symptoms}</td>
                    <td style={{ padding: '12px' }}>{record.diagnosis}</td>
                    <td style={{ padding: '12px' }}>{record.prescribedMedicines.join(', ')}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MedicalRecords;