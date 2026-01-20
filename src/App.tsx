import { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Patients from './components/Patients';
import MedicalRecords from './components/MedicalRecords';
import Pharmacy from './components/Pharmacy';
import Billing from './components/Billing';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Patient, MedicalRecord, Medicine, Invoice, Payment, Activity } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const [patients, setPatients] = useLocalStorage<Patient>('patients', []);
  const [records, setRecords] = useLocalStorage<MedicalRecord>('records', []);
  const [medicines, setMedicines] = useLocalStorage<Medicine>('medicines', []);
  const [invoices, setInvoices] = useLocalStorage<Invoice>('invoices', []);
  const [payments, setPayments] = useLocalStorage<Payment>('payments', []);
  const [activities, setActivities] = useLocalStorage<Activity>('activities', []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard patients={patients} medicines={medicines} invoices={invoices} activities={activities} />;
      case 'patients':
        return <Patients patients={patients} setPatients={setPatients} activities={activities} setActivities={setActivities} />;
      case 'records':
        return <MedicalRecords patients={patients} records={records} setRecords={setRecords} />;
      case 'pharmacy':
        return <Pharmacy medicines={medicines} setMedicines={setMedicines} activities={activities} setActivities={setActivities} />;
      case 'billing':
        return <Billing patients={patients} invoices={invoices} setInvoices={setInvoices} payments={payments} setPayments={setPayments} activities={activities} setActivities={setActivities} />;
      default:
        return <Dashboard patients={patients} medicines={medicines} invoices={invoices} activities={activities} />;
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main style={{ maxWidth: '1200px', margin: '0 auto', backgroundColor: 'white', minHeight: 'calc(100vh - 100px)' }}>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;