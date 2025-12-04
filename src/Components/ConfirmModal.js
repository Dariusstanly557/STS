import React from 'react';
import '../App.css';

function ConfirmModal({ open, title = 'Confirm', message = '', onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="confirm-overlay" role="presentation" onClick={onCancel}>
      <div
        className="confirm-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="confirm-header">
          <strong>{title}</strong>
        </div>
        <div className="confirm-body">{message}</div>
        <div className="confirm-actions">
          <button className="confirm-btn confirm-cancel" onClick={onCancel}>Cancel</button>
          <button className="confirm-btn confirm-ok" onClick={onConfirm}>Yes</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
