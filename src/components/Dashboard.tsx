import React from 'react';
import type { Patient, Medicine, Invoice, Activity } from '../types';
import { format, isToday } from 'date-fns';

interface DashboardProps {
  patients: Patient[];
  medicines: Medicine[];
  invoices: Invoice[];
  activities: Activity[];
}

const Dashboard: React.FC<DashboardProps> = ({ patients, medicines, invoices, activities }) => {
  const totalPatients = patients.length;
  const patientsAdmittedToday = patients.filter(p => isToday(new Date(p.createdAt))).length;
  const availableBeds = 50; // Mock
  const availableMedicines = medicines.reduce((sum, m) => sum + m.quantity, 0);
  const totalPayments = invoices.filter(i => i.status === 'Paid').reduce((sum, i) => sum + i.total, 0);

  const recentActivities = activities.slice(-5).reverse();

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px' }}>Dashboard</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '10px' }}>Total Patients</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>{totalPatients}</p>
        </div>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '10px' }}>Admitted Today</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>{patientsAdmittedToday}</p>
        </div>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '10px' }}>Available Beds</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>{availableBeds}</p>
        </div>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '10px' }}>Available Medicines</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>{availableMedicines}</p>
        </div>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '10px' }}>Total Payments</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>${totalPayments.toFixed(2)}</p>
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '15px' }}>Recent Activity</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {recentActivities.length === 0 ? (
            <li style={{ padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>No recent activities</li>
          ) : (
            recentActivities.map((activity) => (
              <li key={activity.id} style={{ padding: '10px', marginBottom: '5px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                <span style={{ fontWeight: '500' }}>{activity.description}</span>
                <span style={{ fontSize: '0.875rem', color: '#666', marginLeft: '10px' }}>
                  {format(new Date(activity.timestamp), 'MMM dd, yyyy HH:mm')}
                </span>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;