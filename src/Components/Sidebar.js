import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

// Exportable menu array so you can extend it later
export const MENU = [
  {
    id: 'masters',
    title: 'Masters',
    icon: function Icon() {
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
          <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zM13 21h8V11h-8v10zM13 3v6h8V3h-8z" />
        </svg>
      );
    },
    children: [
      { id: 'group', title: 'Group Master', path: '/', icon: '📁' },
      { id: 'role', title: 'Role Master', path: '/role', icon: '🔐' },
      { id: 'category-type', title: 'Category Type Master', path: '/category-type', icon: '🗂️' },
      { id: 'category-table', title: 'Category Table Master', path: '/category-table', icon: '📊' },
    ],
  },
];

function Sidebar({ menu = MENU }) {
  const [openParents, setOpenParents] = useState({});
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const toggleParent = (id) => {
    setOpenParents((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCollapsed = () => {
    setCollapsed((c) => !c);
  };

  const handleChildClick = (path) => {
    navigate(path);
  };

  return (
    <aside className={"app-sidebar" + (collapsed ? ' collapsed' : '')}>
      <div className="sidebar-toggle" onClick={toggleCollapsed} aria-label="Toggle sidebar">
        {collapsed ? '»' : '«'}
      </div>

      {menu.map((parent) => {
        const ParentIcon = parent.icon;
        const open = !!openParents[parent.id];
        return (
          <div className="sidebar-parent" key={parent.id}>
            <div className="parent-row" onClick={() => toggleParent(parent.id)}>
              <div className="parent-left">
                <span className="parent-icon"><ParentIcon /></span>
                <span className="parent-title">{parent.title}</span>
              </div>
              <div className="parent-arrow">{open ? '▾' : '▸'}</div>
            </div>

            {open && (
              <div className="parent-children">
                {parent.children.map((c) => (
                  <div
                    key={c.id}
                    className="child-row"
                    onClick={() => handleChildClick(c.path)}
                  >
                    <span className="child-icon">{c.icon}</span>
                    <span className="child-title">{c.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </aside>
  );
}

export default Sidebar;
