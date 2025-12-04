import React, { useState } from 'react';

function AdminDashboard() {
  const [groupName, setGroupName] = useState('');

  const handleCreate = () => {
    console.log('Group Created:', groupName);
    // You can redirect or save to backend here
  };

  return (
    <div>
      <h2>Create Group</h2>
      <input
        type="text"
        placeholder="Enter group name"
        value={groupName}
        onChange={(e) => setGroupName(e.target.value)}
      />
      <button onClick={handleCreate}>Create</button>
    </div>
  );
}

export default AdminDashboard;