import React, { useState } from 'react';
import type { Patient, Activity } from '../types';
import PatientRegister from './PatientRegister';
import PatientList from './PatientList';
import PatientDetail from './PatientDetail';

interface PatientsProps {
  patients: Patient[];
  setPatients: (patients: Patient[] | ((prev: Patient[]) => Patient[])) => void;
  activities: Activity[];
  setActivities: (activities: Activity[] | ((prev: Activity[]) => Activity[])) => void;
}

const Patients: React.FC<PatientsProps> = ({ patients, setPatients, setActivities }) => {
  const [view, setView] = useState<'list' | 'register' | 'detail'>('list');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const handlePatientAdded = (patient: Patient) => {
    setPatients(prev => [...prev, patient]);
  };

  const handleActivityAdded = (activity: Activity) => {
    setActivities(prev => [...prev, activity]);
  };

  const handleSelectPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setView('detail');
  };

  const handleBackToList = () => {
    setSelectedPatient(null);
    setView('list');
  };

  const handleUpdatePatient = (updatedPatient: Patient) => {
    setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p));
    setSelectedPatient(updatedPatient);
  };

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setView('register')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          Register New Patient
        </button>
        <button
          onClick={() => setView('list')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6b7280',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          View Patient List
        </button>
      </div>

      {view === 'register' && (
        <PatientRegister
          onPatientAdded={handlePatientAdded}
          onActivityAdded={handleActivityAdded}
        />
      )}

      {view === 'list' && (
        <PatientList
          patients={patients}
          onSelectPatient={handleSelectPatient}
        />
      )}

      {view === 'detail' && (
        <PatientDetail
          patient={selectedPatient}
          onBack={handleBackToList}
          onUpdatePatient={handleUpdatePatient}
        />
      )}
    </div>
  );
};

export default Patients;