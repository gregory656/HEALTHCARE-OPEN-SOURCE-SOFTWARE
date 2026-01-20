import React, { useState } from 'react';
import type { Medicine, Activity } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { format, isAfter } from 'date-fns';

interface PharmacyProps {
  medicines: Medicine[];
  setMedicines: (medicines: Medicine[] | ((prev: Medicine[]) => Medicine[])) => void;
  activities: Activity[];
  setActivities: (activities: Activity[] | ((prev: Activity[]) => Activity[])) => void;
}

const Pharmacy: React.FC<PharmacyProps> = ({ medicines, setMedicines, setActivities }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    expiryDate: '',
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    if (!formData.quantity || isNaN(Number(formData.quantity)) || Number(formData.quantity) < 0) newErrors.quantity = 'Valid quantity is required';
    if (!formData.expiryDate) newErrors.expiryDate = 'Expiry date is required';
    else if (isAfter(new Date(), new Date(formData.expiryDate))) newErrors.expiryDate = 'Expiry date must be in the future';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (editingId) {
      // Update existing
      setMedicines(prev => prev.map(m => m.id === editingId ? {
        ...m,
        name: formData.name,
        category: formData.category,
        quantity: Number(formData.quantity),
        expiryDate: formData.expiryDate,
      } : m));
      setEditingId(null);
    } else {
      // Add new
      const newMedicine: Medicine = {
        id: uuidv4(),
        name: formData.name,
        category: formData.category,
        quantity: Number(formData.quantity),
        expiryDate: formData.expiryDate,
      };
      setMedicines(prev => [...prev, newMedicine]);

      const activity: Activity = {
        id: uuidv4(),
        type: 'medicine_added',
        description: `Medicine ${newMedicine.name} added to inventory`,
        timestamp: new Date().toISOString(),
      };
      setActivities(prev => [...prev, activity]);
    }

    // Reset form
    setFormData({
      name: '',
      category: '',
      quantity: '',
      expiryDate: '',
    });
  };

  const handleEdit = (medicine: Medicine) => {
    setFormData({
      name: medicine.name,
      category: medicine.category,
      quantity: medicine.quantity.toString(),
      expiryDate: medicine.expiryDate,
    });
    setEditingId(medicine.id);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      name: '',
      category: '',
      quantity: '',
      expiryDate: '',
    });
  };

  const isLowStock = (quantity: number) => quantity < 10;

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px' }}>Pharmacy Management</h2>

      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '15px' }}>
          {editingId ? 'Update Medicine' : 'Add New Medicine'}
        </h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '600px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            {errors.name && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.name}</span>}
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            {errors.category && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.category}</span>}
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            {errors.quantity && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.quantity}</span>}
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Expiry Date</label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            {errors.expiryDate && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.expiryDate}</span>}
          </div>
          <div>
            <button
              type="submit"
              style={{
                padding: '10px 20px',
                backgroundColor: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: '500',
                marginRight: '10px'
              }}
            >
              {editingId ? 'Update' : 'Add'} Medicine
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '15px' }}>Medicine Inventory</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', border: '1px solid #ddd' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9f9f9' }}>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Category</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Quantity</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Expiry Date</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {medicines.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '12px', textAlign: 'center', color: '#666' }}>No medicines in inventory</td>
                </tr>
              ) : (
                medicines.map((medicine) => (
                  <tr key={medicine.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>{medicine.name}</td>
                    <td style={{ padding: '12px' }}>{medicine.category}</td>
                    <td style={{ padding: '12px', color: isLowStock(medicine.quantity) ? 'red' : 'black' }}>
                      {medicine.quantity}
                      {isLowStock(medicine.quantity) && ' (Low Stock)'}
                    </td>
                    <td style={{ padding: '12px' }}>{format(new Date(medicine.expiryDate), 'MMM dd, yyyy')}</td>
                    <td style={{ padding: '12px' }}>
                      {isAfter(new Date(), new Date(medicine.expiryDate)) ? (
                        <span style={{ color: 'red' }}>Expired</span>
                      ) : (
                        <span style={{ color: 'green' }}>Valid</span>
                      )}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button
                        onClick={() => handleEdit(medicine)}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#f59e0b',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Edit
                      </button>
                    </td>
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

export default Pharmacy;