import React, { useState } from 'react';
import '../../src/App.css';
import ConfirmModal from '../Components/ConfirmModal';
import Toast from '../Components/Toast';

function CategoryTableMaster() {
  const initialTables = [
    { name: 'Products', description: 'Table containing product definitions' },
    { name: 'Customers', description: 'Customer master data' },
    { name: 'Orders', description: 'Orders and transactions' },
  ];

  const [tables, setTables] = useState(initialTables);
  const [tableName, setTableName] = useState('');
  const [tableDescription, setTableDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [selectedIndex, setSelectedIndex] = useState(null);

  const validate = () => {
    const e = {};
    if (!tableName.trim()) e.tableName = 'Table Name is required';
    if (!tableDescription.trim()) e.tableDescription = 'Table Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const [toast, setToast] = useState({ open: false, message: '' });
  const closeToast = () => setToast({ open: false, message: '' });

  const handleCreate = () => {
    if (!validate()) return;

    const name = tableName.trim();
    const foundIndex = tables.findIndex((t) => t.name.toLowerCase() === name.toLowerCase());
    if (foundIndex !== -1 && foundIndex !== selectedIndex) {
      setToast({ open: true, message: `Duplicate table name: ${name}` });
      return;
    }

    const newTable = { name, description: tableDescription.trim() };
    if (selectedIndex !== null) {
      setTables((prev) => prev.map((t, i) => (i === selectedIndex ? newTable : t)));
    } else {
      setTables((prev) => [newTable, ...prev]);
    }

    setTableName('');
    setTableDescription('');
    setSelectedIndex(null);
    setErrors({});
  };

  const handleSelect = (index) => {
    const t = tables[index];
    setSelectedIndex(index);
    setTableName(t.name);
    setTableDescription(t.description);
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
    setTables((prev) => prev.filter((_, i) => i !== index));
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
        <h3>Category Tables</h3>
        <div className="group-table-wrapper">
          <table className="group-table">
            <thead>
              <tr>
                <th>Table Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tables.map((t, idx) => (
                <tr key={t.name + idx} className={selectedIndex === idx ? 'selected-row' : ''} onClick={() => handleSelect(idx)}>
                  <td className="cell-name">{t.name}</td>
                  <td className="cell-desc">{t.description}</td>
                  <td className="cell-actions">
                    <button className="action-btn btn-edit" onClick={(e) => handleEdit(idx, e)} aria-label={`Edit ${t.name}`} title="Edit">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="#fff"/>
                        <path d="M20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" fill="#fff"/>
                      </svg>
                    </button>
                    <button className="action-btn btn-delete" onClick={(e) => handleDelete(idx, e)} aria-label={`Delete ${t.name}`} title="Delete">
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

      <ConfirmModal open={confirmOpen} title="Delete Table" message={toDeleteIndex !== null ? `Are you sure you want to delete table "${tables[toDeleteIndex].name}"?` : ''} onConfirm={confirmDelete} onCancel={cancelDelete} />

      <div className="group-form">
        <h3>{selectedIndex !== null ? 'Edit Table' : 'Create Table'}</h3>

        <label>
          Table Name
          <input type="text" value={tableName} onChange={(e) => setTableName(e.target.value)} required />
          {errors.tableName && <div className="field-error">{errors.tableName}</div>}
        </label>

        <label>
          Table Description
          <textarea value={tableDescription} onChange={(e) => setTableDescription(e.target.value)} required rows={4} />
          {errors.tableDescription && <div className="field-error">{errors.tableDescription}</div>}
        </label>

        <div className="form-actions">
          <button onClick={handleCreate}>{selectedIndex !== null ? 'Update' : 'Create'}</button>
        </div>
      </div>

      <Toast open={toast.open} message={toast.message} onClose={closeToast} />
    </div>
  );
}

export default CategoryTableMaster;
