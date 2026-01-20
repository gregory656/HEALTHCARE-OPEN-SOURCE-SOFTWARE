import React, { useState } from 'react';
import type { Patient, Visit } from '../types';
import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';

interface PatientDetailProps {
  patient: Patient | null;
  onBack: () => void;
  onUpdatePatient: (patient: Patient) => void;
}

const PatientDetail: React.FC<PatientDetailProps> = ({ patient, onBack, onUpdatePatient }) => {
  const [editingNotes, setEditingNotes] = useState(false);
  const [medicalNotes, setMedicalNotes] = useState(patient?.medicalNotes || '');
  const [newVisitNotes, setNewVisitNotes] = useState('');

  if (!patient) return null;

  const handleSaveNotes = () => {
    const updatedPatient = { ...patient, medicalNotes };
    onUpdatePatient(updatedPatient);
    setEditingNotes(false);
  };

  const handleAddVisit = () => {
    if (!newVisitNotes.trim()) return;
    const newVisit: Visit = {
      id: uuidv4(),
      date: new Date().toISOString(),
      notes: newVisitNotes,
    };
    const updatedPatient = { ...patient, visitHistory: [...patient.visitHistory, newVisit] };
    onUpdatePatient(updatedPatient);
    setNewVisitNotes('');
  };

  return (
    <div style={{ padding: '20px' }}>
      <button
        onClick={onBack}
        style={{
          padding: '8px 16px',
          backgroundColor: '#6b7280',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '20px'
        }}
      >
        Back to List
      </button>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px' }}>Patient Details</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '10px' }}>Basic Information</h3>
          <p><strong>ID:</strong> {patient.id}</p>
          <p><strong>Name:</strong> {patient.fullName}</p>
          <p><strong>Age:</strong> {patient.age}</p>
          <p><strong>Gender:</strong> {patient.gender}</p>
          <p><strong>Contact:</strong> {patient.contact}</p>
          <p><strong>Diagnosis:</strong> {patient.diagnosisSummary}</p>
          <p><strong>Status:</strong> {patient.admissionStatus}</p>
          <p><strong>Registered:</strong> {format(new Date(patient.createdAt), 'MMM dd, yyyy')}</p>
        </div>

        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '10px' }}>Medical Notes</h3>
          {editingNotes ? (
            <div>
              <textarea
                value={medicalNotes}
                onChange={(e) => setMedicalNotes(e.target.value)}
                rows={6}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '10px' }}
              />
              <button
                onClick={handleSaveNotes}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  marginRight: '10px'
                }}
              >
                Save
              </button>
              <button
                onClick={() => {
                  setMedicalNotes(patient.medicalNotes);
                  setEditingNotes(false);
                }}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          ) : (
            <div>
              <p style={{ whiteSpace: 'pre-wrap', backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '4px', minHeight: '100px' }}>
                {patient.medicalNotes || 'No notes available'}
              </p>
              <button
                onClick={() => setEditingNotes(true)}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  marginTop: '10px'
                }}
              >
                Edit Notes
              </button>
            </div>
          )}
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '15px' }}>Visit History</h3>
        <div style={{ marginBottom: '15px' }}>
          <textarea
            placeholder="Add new visit notes"
            value={newVisitNotes}
            onChange={(e) => setNewVisitNotes(e.target.value)}
            rows={3}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '10px' }}
          />
          <button
            onClick={handleAddVisit}
            style={{
              padding: '6px 12px',
              backgroundColor: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Add Visit
          </button>
        </div>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {patient.visitHistory.length === 0 ? (
            <li style={{ padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>No visits recorded</li>
          ) : (
            patient.visitHistory.map((visit) => (
              <li key={visit.id} style={{ padding: '10px', marginBottom: '5px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                <strong>{format(new Date(visit.date), 'MMM dd, yyyy HH:mm')}</strong>
                <p style={{ marginTop: '5px' }}>{visit.notes}</p>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default PatientDetail;