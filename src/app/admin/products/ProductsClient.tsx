'use client';

import { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Package, X, CheckCircle, AlertCircle, Image as ImageIcon } from 'lucide-react';
import styles from './page.module.css';

const CATEGORY_OPTIONS = [
  'Patient Monitoring Equipment',
  'OT Equipment',
  'Hospital Furniture',
  'Diagnostic Equipment',
  'Life Support Equipment',
  'Surgical Instruments',
  'Imaging Equipment',
  'Laboratory Equipment',
  'Emergency & Critical Care',
  'Other Hospital Equipment'
];

// Toast Component
const Toast = ({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) => {
  if (!message) return null;
  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      {type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
      <span>{message}</span>
      <button onClick={onClose} className={styles.closeToast}><X size={16} /></button>
    </div>
  );
};

export default function ProductsClient({ initialProducts }: { initialProducts: any[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');
  
  // Toast state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    subcategory: '',
    brand: '',
    modelNumber: '',
    availability: 'IN_STOCK',
    imageUrl: '',
    minPrice: '',
    maxPrice: '',
    priceDisplay: '',
    moq: '1 Unit',
    leadTime: '5–10 Days',
    warranty: '1 Year OEM Warranty',
    shortDescription: '',
    specifications: ''
  });

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleOpenModal = (product: any = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name || '',
        category: product.category || '',
        subcategory: product.subcategory || '',
        brand: product.brand || '',
        modelNumber: product.modelNumber || '',
        availability: product.availability || 'IN_STOCK',
        imageUrl: product.imageUrl || '',
        minPrice: product.minPrice ? product.minPrice.toString() : '',
        maxPrice: product.maxPrice ? product.maxPrice.toString() : '',
        priceDisplay: product.priceDisplay || '',
        moq: product.moq || '1 Unit',
        leadTime: product.leadTime || '5–10 Days',
        warranty: product.warranty || '1 Year OEM Warranty',
        shortDescription: product.shortDescription || '',
        specifications: typeof product.specifications === 'string' ? product.specifications : JSON.stringify(product.specifications || [])
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        category: '',
        subcategory: '',
        brand: '',
        modelNumber: '',
        availability: 'IN_STOCK',
        imageUrl: '',
        minPrice: '',
        maxPrice: '',
        priceDisplay: '',
        moq: '1 Unit',
        leadTime: '5–10 Days',
        warranty: '1 Year OEM Warranty',
        shortDescription: '',
        specifications: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      if (editingProduct) {
        // Update
        const res = await fetch(`/api/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        
        if (!res.ok) throw new Error('Failed to update product');
        
        const updated = await res.json();
        setProducts(products.map(p => p.id === updated.id ? updated : p));
        showToast('Product updated successfully', 'success');
      } else {
        // Create
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        
        if (!res.ok) throw new Error('Failed to create product');
        
        const created = await res.json();
        setProducts([created, ...products]);
        showToast('Product created successfully', 'success');
      }
      handleCloseModal();
    } catch (err: any) {
      showToast(err.message || 'Something went wrong', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deletingProductId) return;
    setIsSaving(true);
    
    try {
      const res = await fetch(`/api/products/${deletingProductId}`, {
        method: 'DELETE'
      });
      
      if (!res.ok) throw new Error('Failed to delete product');
      
      setProducts(products.filter(p => p.id !== deletingProductId));
      showToast('Product deleted successfully', 'success');
      setIsDeleteModalOpen(false);
      setDeletingProductId(null);
    } catch (err: any) {
      showToast(err.message || 'Failed to delete', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.container}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>B2B Medical Equipment Inventory</h1>
          <p className={styles.subtitle}>Manage catalog items, pricing ranges, MOQs, warranties, and stock availability.</p>
        </div>
        <div className={styles.actions}>
          <div className={styles.searchBox}>
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search products, brands..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className={styles.addBtn} onClick={() => handleOpenModal()}>
            <Plus size={18} />
            Add Product
          </button>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Brand</th>
              <th>Price Display</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: '40px' }}>No products found.</td></tr>
            ) : filteredProducts.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className={styles.productInfo}>
                    <div className={styles.imageWrapper}>
                      {p.imageUrl ? (
                         <img 
                          src={p.imageUrl} 
                          alt={p.name} 
                          onError={(e) => { (e.target as HTMLImageElement).src = '/images/placeholder.png'; }}
                        />
                      ) : <Package size={20} />}
                    </div>
                    <div>
                      <span className={styles.productName}>{p.name}</span>
                      {p.subcategory && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Subcat: {p.subcategory}</div>}
                    </div>
                  </div>
                </td>
                <td><span className={styles.badge}>{p.category}</span></td>
                <td><span className={styles.brandText}>{p.brand}</span></td>
                <td><strong style={{ color: 'var(--secondary, #0d9488)', fontSize: '0.88rem' }}>{p.priceDisplay || (p.minPrice ? `₹${p.minPrice}` : 'Price on Request')}</strong></td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[(p.availability || 'IN_STOCK').toLowerCase()] || ''}`}>
                    {(p.availability || 'IN_STOCK').replace('_', ' ')}
                  </span>
                </td>
                <td>
                  <div className={styles.actionButtons}>
                    <button className={styles.editBtn} onClick={() => handleOpenModal(p)}><Edit2 size={16} /></button>
                    <button className={styles.deleteBtn} onClick={() => { setDeletingProductId(p.id); setIsDeleteModalOpen(true); }}><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContainer} style={{ maxWidth: '680px' }}>
            <div className={styles.modalHeader}>
              <h2>{editingProduct ? 'Edit Medical Equipment' : 'Add New Medical Equipment'}</h2>
              <button className={styles.closeBtn} onClick={handleCloseModal}><X size={20} /></button>
            </div>
            
            <form onSubmit={handleSave} className={styles.modalForm}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label>Product Name *</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. BPL Cardiart 108T-DIGI" />
                </div>
                
                <div className={styles.formGroup}>
                  <label>Brand / Manufacturer *</label>
                  <input required type="text" value={formData.brand} onChange={e => setFormData({ ...formData, brand: e.target.value })} placeholder="e.g. BPL Medical Technologies" />
                </div>
                
                <div className={styles.formGroup}>
                  <label>Category *</label>
                  <select required value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                    <option value="">Select Major Category</option>
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Subcategory</label>
                  <input type="text" value={formData.subcategory} onChange={e => setFormData({ ...formData, subcategory: e.target.value })} placeholder="e.g. ECG Monitor, ICU Bed" />
                </div>

                <div className={styles.formGroup}>
                  <label>Model Number</label>
                  <input type="text" value={formData.modelNumber} onChange={e => setFormData({ ...formData, modelNumber: e.target.value })} placeholder="e.g. 108T-DIGI" />
                </div>

                <div className={styles.formGroup}>
                  <label>Availability Status</label>
                  <select value={formData.availability} onChange={e => setFormData({ ...formData, availability: e.target.value })}>
                    <option value="IN_STOCK">In Stock</option>
                    <option value="LIMITED">Limited</option>
                    <option value="OUT_OF_STOCK">Out of Stock</option>
                  </select>
                </div>
              </div>

              {/* Pricing Section */}
              <div className={styles.formGrid} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={styles.formGroup}>
                  <label>Min Price (INR)</label>
                  <input type="number" value={formData.minPrice} onChange={e => setFormData({ ...formData, minPrice: e.target.value })} placeholder="22000" />
                </div>
                <div className={styles.formGroup}>
                  <label>Max Price (INR)</label>
                  <input type="number" value={formData.maxPrice} onChange={e => setFormData({ ...formData, maxPrice: e.target.value })} placeholder="35000" />
                </div>
                <div className={styles.formGroup}>
                  <label>Price Display String</label>
                  <input type="text" value={formData.priceDisplay} onChange={e => setFormData({ ...formData, priceDisplay: e.target.value })} placeholder="₹22,000 – ₹35,000" />
                </div>
              </div>

              {/* Logistics & Commercial Specs */}
              <div className={styles.formGrid} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={styles.formGroup}>
                  <label>MOQ</label>
                  <input type="text" value={formData.moq} onChange={e => setFormData({ ...formData, moq: e.target.value })} placeholder="1 Unit" />
                </div>
                <div className={styles.formGroup}>
                  <label>Lead / Delivery Time</label>
                  <input type="text" value={formData.leadTime} onChange={e => setFormData({ ...formData, leadTime: e.target.value })} placeholder="5–10 Days" />
                </div>
                <div className={styles.formGroup}>
                  <label>Warranty</label>
                  <input type="text" value={formData.warranty} onChange={e => setFormData({ ...formData, warranty: e.target.value })} placeholder="1 Year OEM Warranty" />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Product Image Path / URL *</label>
                <div className={styles.imageInputWrapper}>
                  <ImageIcon size={18} />
                  <input required type="text" value={formData.imageUrl} onChange={e => setFormData({ ...formData, imageUrl: e.target.value })} placeholder="/images/products/patient-monitoring/ecg-monitor.png" />
                </div>
                {formData.imageUrl && (
                  <div className={styles.imagePreview}>
                    <img src={formData.imageUrl} alt="Preview" onError={(e) => { (e.target as HTMLImageElement).src = '/images/placeholder.png'; }} />
                  </div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Short Overview Description</label>
                <textarea rows={2} value={formData.shortDescription} onChange={e => setFormData({ ...formData, shortDescription: e.target.value })} placeholder="Brief summary of product..." />
              </div>

              <div className={styles.modalActions}>
                <button type="button" className={styles.cancelBtn} onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className={styles.saveBtn} disabled={isSaving}>
                  {isSaving ? 'Saving...' : (editingProduct ? 'Save Changes' : 'Create Product')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={`${styles.modalContainer} ${styles.deleteModal}`}>
            <div className={styles.deleteIconWrapper}>
              <AlertCircle size={32} />
            </div>
            <h2>Delete Product</h2>
            <p>Are you sure you want to delete this product? This action cannot be undone.</p>
            <div className={styles.modalActions}>
              <button className={styles.cancelBtn} onClick={() => setIsDeleteModalOpen(false)}>Cancel</button>
              <button className={styles.confirmDeleteBtn} onClick={confirmDelete} disabled={isSaving}>
                {isSaving ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
