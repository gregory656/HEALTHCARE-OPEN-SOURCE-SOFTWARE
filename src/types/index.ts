export interface Patient {
  id: string;
  fullName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  diagnosisSummary: string;
  admissionStatus: 'Outpatient' | 'Inpatient';
  createdAt: string;
  medicalNotes: string;
  visitHistory: Visit[];
}

export interface Visit {
  id: string;
  date: string;
  notes: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  date: string;
  symptoms: string;
  diagnosis: string;
  prescribedMedicines: string[];
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  quantity: number;
  expiryDate: string;
}

export interface Invoice {
  id: string;
  patientId: string;
  consultationFee: number;
  medicineCharges: number;
  otherServices: number;
  total: number;
  status: 'Paid' | 'Pending';
  createdAt: string;
}

export interface Payment {
  id: string;
  invoiceId: string;
  amount: number;
  date: string;
}

export interface Activity {
  id: string;
  type: 'patient_registered' | 'payment_recorded' | 'medicine_added';
  description: string;
  timestamp: string;
}