'use client';

import { useState, useEffect } from 'react';
import { Mail, Phone, Building, Calendar, CheckCircle, Clock, Search, Trash2 } from 'lucide-react';
import styles from './page.module.css';

export default function InquiriesClient({ initialInquiries }: { initialInquiries: any[] }) {
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');
  
  const handleStatusChange = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setInquiries(inquiries.map(inq => inq.id === id ? { ...inq, status } : inq));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this inquiry?')) return;
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setInquiries(inquiries.filter(inq => inq.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filteredInquiries = inquiries.filter(inq => {
    const matchesSearch = inq.customerName.toLowerCase().includes(search.toLowerCase()) || 
                          inq.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'ALL' || inq.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Inquiry Management</h1>
          <p className={styles.subtitle}>View and manage customer requests, quotations, and demos.</p>
        </div>
        <div className={styles.actions}>
          <div className={styles.searchBox}>
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select 
            className={styles.filterSelect}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="CONTACTED">Contacted</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Contact Info</th>
              <th>Type</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInquiries.length === 0 ? (
              <tr><td colSpan={6} style={{textAlign: 'center', padding: '40px'}}>No inquiries found.</td></tr>
            ) : filteredInquiries.map((inq) => (
              <tr key={inq.id}>
                <td>
                  <div className={styles.customerName}>{inq.customerName}</div>
                  <div className={styles.hospitalInfo}>
                    <Building size={12} /> {inq.hospital}
                  </div>
                </td>
                <td>
                  <div className={styles.contactInfo}>
                    <Mail size={12} /> <a href={`mailto:${inq.email}`}>{inq.email}</a>
                  </div>
                  <div className={styles.contactInfo}>
                    <Phone size={12} /> {inq.phone}
                  </div>
                </td>
                <td>
                  <span className={styles.badge}>{inq.inquiryType}</span>
                </td>
                <td>
                  <select 
                    className={`${styles.statusSelect} ${styles[inq.status.toLowerCase()] || ''}`}
                    value={inq.status}
                    onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                  >
                    <option value="PENDING">Pending</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </td>
                <td>
                  <div className={styles.dateInfo}>
                    <Calendar size={12} /> {new Date(inq.createdAt).toLocaleDateString()}
                  </div>
                </td>
                <td>
                  <button className={styles.deleteBtn} onClick={() => handleDelete(inq.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
