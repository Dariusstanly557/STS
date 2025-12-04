import React, { useState } from 'react';
import '../../src/App.css';
import ConfirmModal from '../Components/ConfirmModal';
import Toast from '../Components/Toast';

function CategoryTypeMaster() {
  const initial = [
    { code: 'C001', name: 'Hardware', description: 'Physical devices and parts' },
    { code: 'C002', name: 'Software', description: 'Applications and services' },
    { code: 'C003', name: 'Services', description: 'Professional and support services' },
  ];

  const [items, setItems] = useState(initial);
  const [categoryCode, setCategoryCode] = useState('');
  const [categoryName, setCategoryName] = useState('');
  const [categoryDesc, setCategoryDesc] = useState('');
  const [errors, setErrors] = useState({});
  const [selectedIndex, setSelectedIndex] = useState(null);

  const validate = () => {
    const e = {};
    if (!categoryCode.trim()) e.categoryCode = 'Category Code is required';
    if (!categoryName.trim()) e.categoryName = 'Category Name is required';
    if (!categoryDesc.trim()) e.categoryDesc = 'Category Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const [toast, setToast] = useState({ open: false, message: '' });
  const closeToast = () => setToast({ open: false, message: '' });

  const handleCreate = () => {
    if (!validate()) return;
    const code = categoryCode.trim();
    const foundIndex = items.findIndex((i) => i.code.toLowerCase() === code.toLowerCase());
    if (foundIndex !== -1 && foundIndex !== selectedIndex) {
      setToast({ open: true, message: `Duplicate category code: ${code}` });
      return;
    }

    const newItem = { code, name: categoryName.trim(), description: categoryDesc.trim() };
    if (selectedIndex !== null) {
      setItems((prev) => prev.map((it, i) => (i === selectedIndex ? newItem : it)));
    } else {
      setItems((prev) => [newItem, ...prev]);
    }

    setCategoryCode('');
    setCategoryName('');
    setCategoryDesc('');
    setSelectedIndex(null);
    setErrors({});
  };

  const handleSelect = (index) => {
    const it = items[index];
    setSelectedIndex(index);
    setCategoryCode(it.code);
    setCategoryName(it.name);
    setCategoryDesc(it.description);
    setErrors({});
  };

  const handleEdit = (index, e) => {
    e.stopPropagation();
    handleSelect(index);
  };

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toDeleteIndex, setToDeleteIndex] = useState(null);

  const handleDelete = (index, e) => {
    e.stopPropagation();
    setToDeleteIndex(index);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    const index = toDeleteIndex;
    setItems((prev) => prev.filter((_, i) => i !== index));
    setConfirmOpen(false);
    setToDeleteIndex(null);
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      if (prev === index) return null;
      if (prev > index) return prev - 1;
      return prev;
    });
  };

  const cancelDelete = () => {
    setConfirmOpen(false);
    setToDeleteIndex(null);
  };

  return (
    <div className="group-container">
      <div className="group-list">
        <h3>Category Types</h3>
        <div className="group-table-wrapper">
          <table className="group-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it, idx) => (
                <tr key={it.code + idx} className={selectedIndex === idx ? 'selected-row' : ''} onClick={() => handleSelect(idx)}>
                  <td className="cell-code">{it.code}</td>
                  <td className="cell-name">{it.name}</td>
                  <td className="cell-desc">{it.description}</td>
                  <td className="cell-actions">
                    <button className="action-btn btn-edit" onClick={(e) => handleEdit(idx, e)} aria-label={`Edit ${it.name}`} title="Edit">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="#fff"/>
                        <path d="M20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" fill="#fff"/>
                      </svg>
                    </button>
                    <button className="action-btn btn-delete" onClick={(e) => handleDelete(idx, e)} aria-label={`Delete ${it.name}`} title="Delete">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12z" fill="#fff" />
                        <path d="M19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="#fff" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal open={confirmOpen} title="Delete Category Type" message={toDeleteIndex !== null ? `Are you sure you want to delete category "${items[toDeleteIndex].name}" (${items[toDeleteIndex].code})?` : ''} onConfirm={confirmDelete} onCancel={cancelDelete} />

      <div className="group-form">
        <h3>{selectedIndex !== null ? 'Edit Category Type' : 'Create Category Type'}</h3>

        <label>
          Category Code
          <input type="text" value={categoryCode} onChange={(e) => setCategoryCode(e.target.value)} required />
          {errors.categoryCode && <div className="field-error">{errors.categoryCode}</div>}
        </label>

        <label>
          Category Name
          <input type="text" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} required />
          {errors.categoryName && <div className="field-error">{errors.categoryName}</div>}
        </label>

        <label>
          Category Description
          <textarea value={categoryDesc} onChange={(e) => setCategoryDesc(e.target.value)} required rows={4} />
          {errors.categoryDesc && <div className="field-error">{errors.categoryDesc}</div>}
        </label>

        <div className="form-actions">
          <button onClick={handleCreate}>{selectedIndex !== null ? 'Update' : 'Create'}</button>
        </div>
      </div>

      <Toast open={toast.open} message={toast.message} onClose={closeToast} />
    </div>
  );
}

export default CategoryTypeMaster;
