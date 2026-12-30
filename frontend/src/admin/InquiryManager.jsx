import React, { useEffect, useState } from 'react';
import { Mail, CheckCircle, Clock, Save } from 'lucide-react';
import { api } from '../api';

export default function InquiryManager() {
  const [inquiries, setInquiries] = useState([]);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [inqStatus, setInqStatus] = useState('new');

  const loadInquiries = async () => {
    const res = await api.getInquiries({ status: statusFilter });
    if (res.success) setInquiries(res.data || []);
  };

  useEffect(() => {
    loadInquiries();
  }, [statusFilter]);

  const selectInquiry = (inq) => {
    setSelectedInquiry(inq);
    setAdminNotes(inq.admin_notes || '');
    setInqStatus(inq.status || 'new');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selectedInquiry) return;

    const res = await api.updateInquiry(selectedInquiry.id, {
      status: inqStatus,
      admin_notes: adminNotes
    });

    if (res.success) {
      loadInquiries();
      setSelectedInquiry(prev => ({ ...prev, status: inqStatus, admin_notes: adminNotes }));
      alert('Inquiry updated successfully.');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#0f172a' }}>Customer Inquiries</h1>
          <p style={{ color: '#64748b' }}>Review customer quote requests and update follow-up status.</p>
        </div>

        <select className="form-select" style={{ width: '180px' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          <option value="new">New</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '30px' }}>
        {/* List */}
        <div style={{ background: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Subject / Item</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inq) => (
                <tr
                  key={inq.id}
                  onClick={() => selectInquiry(inq)}
                  style={{ cursor: 'pointer', background: selectedInquiry?.id === inq.id ? '#fef3c7' : 'transparent' }}
                >
                  <td><strong>{inq.customer_name}</strong></td>
                  <td>{inq.phone}</td>
                  <td>{inq.product_name || inq.subject}</td>
                  <td>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '10px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      background: inq.status === 'new' ? '#fef3c7' : inq.status === 'in_progress' ? '#e0f2fe' : '#dcfce7',
                      color: inq.status === 'new' ? '#b45309' : inq.status === 'in_progress' ? '#0284c7' : '#15803d'
                    }}>
                      {inq.status.toUpperCase()}
                    </span>
                  </td>
                  <td>{new Date(inq.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Selected Detail View */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
          {selectedInquiry ? (
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Inquiry Details</h3>

              <div style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{selectedInquiry.customer_name}</div>
                <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Phone: {selectedInquiry.phone}</div>
                <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Email: {selectedInquiry.email}</div>
              </div>

              {selectedInquiry.product_name && (
                <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.9rem' }}>
                  Product: <strong>{selectedInquiry.product_name}</strong>
                  {selectedInquiry.product_sku && <div>SKU: {selectedInquiry.product_sku}</div>}
                </div>
              )}

              <div style={{ marginBottom: '20px' }}>
                <label className="form-label">Message:</label>
                <div style={{ background: '#f1f5f9', padding: '14px', borderRadius: '8px', fontSize: '0.9rem', whiteSpace: 'pre-line' }}>
                  {selectedInquiry.message}
                </div>
              </div>

              <form onSubmit={handleUpdate}>
                <div className="form-group">
                  <label className="form-label">Update Status</label>
                  <select className="form-select" value={inqStatus} onChange={(e) => setInqStatus(e.target.value)}>
                    <option value="new">New</option>
                    <option value="in_progress">In Progress</option>
                    <option value="closed">Closed / Responded</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Admin Follow-Up Notes</label>
                  <textarea
                    rows="4"
                    className="form-textarea"
                    placeholder="Enter phone notes, quote details..."
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <Save size={18} /> Update Inquiry
                </button>
              </form>
            </div>
          ) : (
            <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
              Select an inquiry from the list to view details and add follow-up notes.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
