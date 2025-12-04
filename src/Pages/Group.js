import React, { useState } from 'react';
import '../../src/App.css';
import ConfirmModal from '../Components/ConfirmModal';
import Toast from '../Components/Toast';

function GroupMaster() {
  // Hot-code sample data for the left grid (10 records for testing vertical scroll)
  const initialGroups = [
    { code: 'G001', name: 'Alpha Team', description: 'Team focusing on frontend' },
    { code: 'G002', name: 'Beta Squad', description: 'Backend services group' },
    { code: 'G003', name: 'Gamma', description: 'DevOps and infra' },
    { code: 'G004', name: 'Delta', description: 'QA and Testing' },
    { code: 'G005', name: 'Epsilon', description: 'Security team' },
    { code: 'G006', name: 'Zeta', description: 'Mobile apps' },
    { code: 'G007', name: 'Eta', description: 'Data Science' },
    { code: 'G008', name: 'Theta', description: 'Research' },
    { code: 'G009', name: 'Iota', description: 'Customer Success' },
    { code: 'G010', name: 'Kappa', description: 'Support' },
  ];

  const [groups, setGroups] = useState(initialGroups);
  const [groupCode, setGroupCode] = useState('');
  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [selectedIndex, setSelectedIndex] = useState(null);

  const validate = () => {
    const e = {};
    if (!groupCode.trim()) e.groupCode = 'Group Code is required';
    if (!groupName.trim()) e.groupName = 'Group Name is required';
    if (!groupDescription.trim()) e.groupDescription = 'Group Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCreate = () => {
    if (!validate()) return;

    // Prevent duplicate group code (case-insensitive)
    const code = groupCode.trim();
    const foundIndex = groups.findIndex((g) => g.code.toLowerCase() === code.toLowerCase());
    if (foundIndex !== -1 && foundIndex !== selectedIndex) {
      // show toast for duplicate
      setToast({ open: true, message: `Duplicate group code: ${code}` });
      return;
    }

    const newGroup = {
      code: code,
      name: groupName.trim(),
      description: groupDescription.trim(),
    };

    if (selectedIndex !== null) {
      // update existing
      setGroups((prev) => prev.map((g, i) => (i === selectedIndex ? newGroup : g)));
    } else {
      // add new group
      setGroups((prev) => [newGroup, ...prev]);
    }

    setGroupCode('');
    setGroupName('');
    setGroupDescription('');
    setSelectedIndex(null);
    setErrors({});
  };

  const handleSelect = (index) => {
    const g = groups[index];
    setSelectedIndex(index);
    setGroupCode(g.code);
    setGroupName(g.name);
    setGroupDescription(g.description);
    setErrors({});
  };

  const handleEdit = (index, e) => {
    e.stopPropagation();
    // reuse selection behavior
    handleSelect(index);
  };

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toDeleteIndex, setToDeleteIndex] = useState(null);

  const handleDelete = (index, e) => {
    e.stopPropagation();
    // show modal
    setToDeleteIndex(index);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    const index = toDeleteIndex;
    setGroups((prev) => prev.filter((_, i) => i !== index));
    setConfirmOpen(false);
    setToDeleteIndex(null);

    // adjust selectedIndex if needed
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      if (prev === index) return null; // we deleted the selected row
      if (prev > index) return prev - 1; // shift index
      return prev;
    });
  };

  const cancelDelete = () => {
    setConfirmOpen(false);
    setToDeleteIndex(null);
  };

  // toast state
  const [toast, setToast] = useState({ open: false, message: '' });

  const closeToast = () => setToast({ open: false, message: '' });

  return (
    <div className="group-container">
      <div className="group-list">
        <h3>Groups</h3>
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
              {groups.map((g, idx) => (
                  <tr
                    key={g.code + idx}
                    className={selectedIndex === idx ? 'selected-row' : ''}
                    onClick={() => handleSelect(idx)}
                  >
                    <td className="cell-code">{g.code}</td>
                    <td className="cell-name">{g.name}</td>
                    <td className="cell-desc">{g.description}</td>
                    <td className="cell-actions">
                      <button
                        className="action-btn btn-edit"
                        onClick={(e) => handleEdit(idx, e)}
                        aria-label={`Edit ${g.name}`}
                        title="Edit"
                      >
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="#fff"/>
                          <path d="M20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" fill="#fff"/>
                        </svg>
                      </button>
                      <button
                        className="action-btn btn-delete"
                        onClick={(e) => handleDelete(idx, e)}
                        aria-label={`Delete ${g.name}`}
                        title="Delete"
                      >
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

      <ConfirmModal
        open={confirmOpen}
        title="Delete Group"
        message={toDeleteIndex !== null ? `Are you sure you want to delete group "${groups[toDeleteIndex].name}" (${groups[toDeleteIndex].code})?` : ''}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      <Toast open={toast.open} message={toast.message} onClose={closeToast} />

      <div className="group-form">
        <h3>{selectedIndex !== null ? 'Edit Group' : 'Create Group'}</h3>

        <label>
          Group Code
          <input
            type="text"
            value={groupCode}
            onChange={(e) => setGroupCode(e.target.value)}
            required
          />
          {errors.groupCode && <div className="field-error">{errors.groupCode}</div>}
        </label>

        <label>
          Group Name
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            required
          />
          {errors.groupName && <div className="field-error">{errors.groupName}</div>}
        </label>

        <label>
          Group Description
          <textarea
            value={groupDescription}
            onChange={(e) => setGroupDescription(e.target.value)}
            required
            rows={4}
          />
          {errors.groupDescription && (
            <div className="field-error">{errors.groupDescription}</div>
          )}
        </label>

        <div className="form-actions">
          <button onClick={handleCreate}>{selectedIndex !== null ? 'Update' : 'Create'}</button>
        </div>
      </div>
    </div>
  );
}

export default GroupMaster;