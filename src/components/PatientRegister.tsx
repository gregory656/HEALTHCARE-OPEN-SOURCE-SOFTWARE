import React, { useState } from 'react';
import type { Patient, Activity } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface PatientRegisterProps {
  onPatientAdded: (patient: Patient) => void;
  onActivityAdded: (activity: Activity) => void;
}

const PatientRegister: React.FC<PatientRegisterProps> = ({ onPatientAdded, onActivityAdded }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    contact: '',
    diagnosisSummary: '',
    admissionStatus: 'Outpatient' as 'Outpatient' | 'Inpatient',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.age || isNaN(Number(formData.age)) || Number(formData.age) <= 0) newErrors.age = 'Valid age is required';
    if (!formData.contact.trim()) newErrors.contact = 'Contact is required';
    if (!formData.diagnosisSummary.trim()) newErrors.diagnosisSummary = 'Diagnosis summary is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newPatient: Patient = {
      id: uuidv4(),
      ...formData,
      age: Number(formData.age),
      createdAt: new Date().toISOString(),
      medicalNotes: '',
      visitHistory: [],
    };

    onPatientAdded(newPatient);

    const activity: Activity = {
      id: uuidv4(),
      type: 'patient_registered',
      description: `Patient ${newPatient.fullName} registered`,
      timestamp: new Date().toISOString(),
    };
    onActivityAdded(activity);

    // Reset form
    setFormData({
      fullName: '',
      age: '',
      gender: 'Male',
      contact: '',
      diagnosisSummary: '',
      admissionStatus: 'Outpatient',
    });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px' }}>Register New Patient</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          {errors.fullName && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.fullName}</span>}
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          {errors.age && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.age}</span>}
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Contact</label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          {errors.contact && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.contact}</span>}
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Diagnosis Summary</label>
          <input
            type="text"
            name="diagnosisSummary"
            value={formData.diagnosisSummary}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          {errors.diagnosisSummary && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.diagnosisSummary}</span>}
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Admission Status</label>
          <select
            name="admissionStatus"
            value={formData.admissionStatus}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="Outpatient">Outpatient</option>
            <option value="Inpatient">Inpatient</option>
          </select>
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
          Register Patient
        </button>
      </form>
    </div>
  );
};

export default PatientRegister;