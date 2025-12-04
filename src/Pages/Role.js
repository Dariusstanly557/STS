import React, { useState } from 'react';
import '../../src/App.css';
import ConfirmModal from '../Components/ConfirmModal';
import Toast from '../Components/Toast';

function RoleMaster() {
  const initialRoles = [
    { code: 'R001', name: 'Admin', description: 'Administrator with full rights' },
    { code: 'R002', name: 'Editor', description: 'Can edit content' },
    { code: 'R003', name: 'Viewer', description: 'Read-only access' },
  ];

  const [roles, setRoles] = useState(initialRoles);
  const [roleCode, setRoleCode] = useState('');
  const [roleName, setRoleName] = useState('');
  const [roleDescription, setRoleDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [selectedIndex, setSelectedIndex] = useState(null);

  const validate = () => {
    const e = {};
    if (!roleCode.trim()) e.roleCode = 'Role Code is required';
    if (!roleName.trim()) e.roleName = 'Role Name is required';
    if (!roleDescription.trim()) e.roleDescription = 'Role Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const [toast, setToast] = useState({ open: false, message: '' });
  const closeToast = () => setToast({ open: false, message: '' });

  const handleCreate = () => {
    if (!validate()) return;

    const code = roleCode.trim();
    const foundIndex = roles.findIndex((r) => r.code.toLowerCase() === code.toLowerCase());
    if (foundIndex !== -1 && foundIndex !== selectedIndex) {
      setToast({ open: true, message: `Duplicate role code: ${code}` });
      return;
    }

    const newRole = { code, name: roleName.trim(), description: roleDescription.trim() };
    if (selectedIndex !== null) {
      setRoles((prev) => prev.map((r, i) => (i === selectedIndex ? newRole : r)));
    } else {
      setRoles((prev) => [newRole, ...prev]);
    }

    setRoleCode('');
    setRoleName('');
    setRoleDescription('');
    setSelectedIndex(null);
    setErrors({});
  };

  const handleSelect = (index) => {
    const r = roles[index];
    setSelectedIndex(index);
    setRoleCode(r.code);
    setRoleName(r.name);
    setRoleDescription(r.description);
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
    setRoles((prev) => prev.filter((_, i) => i !== index));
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
        <h3>Roles</h3>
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
              {roles.map((r, idx) => (
                <tr key={r.code + idx} className={selectedIndex === idx ? 'selected-row' : ''} onClick={() => handleSelect(idx)}>
                  <td className="cell-code">{r.code}</td>
                  <td className="cell-name">{r.name}</td>
                  <td className="cell-desc">{r.description}</td>
                  <td className="cell-actions">
                    <button className="action-btn btn-edit" onClick={(e) => handleEdit(idx, e)} aria-label={`Edit ${r.name}`} title="Edit">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="#fff"/>
                        <path d="M20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" fill="#fff"/>
                      </svg>
                    </button>
                    <button className="action-btn btn-delete" onClick={(e) => handleDelete(idx, e)} aria-label={`Delete ${r.name}`} title="Delete">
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

      <ConfirmModal open={confirmOpen} title="Delete Role" message={toDeleteIndex !== null ? `Are you sure you want to delete role "${roles[toDeleteIndex].name}" (${roles[toDeleteIndex].code})?` : ''} onConfirm={confirmDelete} onCancel={cancelDelete} />

      <div className="group-form">
        <h3>{selectedIndex !== null ? 'Edit Role' : 'Create Role'}</h3>

        <label>
          Role Code
          <input type="text" value={roleCode} onChange={(e) => setRoleCode(e.target.value)} required />
          {errors.roleCode && <div className="field-error">{errors.roleCode}</div>}
        </label>

        <label>
          Role Name
          <input type="text" value={roleName} onChange={(e) => setRoleName(e.target.value)} required />
          {errors.roleName && <div className="field-error">{errors.roleName}</div>}
        </label>

        <label>
          Role Description
          <textarea value={roleDescription} onChange={(e) => setRoleDescription(e.target.value)} required rows={4} />
          {errors.roleDescription && <div className="field-error">{errors.roleDescription}</div>}
        </label>

        <div className="form-actions">
          <button onClick={handleCreate}>{selectedIndex !== null ? 'Update' : 'Create'}</button>
        </div>
      </div>

      <Toast open={toast.open} message={toast.message} onClose={closeToast} />
    </div>
  );
}

export default RoleMaster;
