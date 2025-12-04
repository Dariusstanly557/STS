import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MENU } from './Sidebar';
import '../App.css';

// Helper to build a lookup map from child path -> parent and child metadata
function buildLookup(menu) {
  const map = new Map();
  menu.forEach((parent) => {
    const parentTitle = parent.title;
    const ParentIcon = parent.icon;
    (parent.children || []).forEach((child) => {
      map.set(child.path, {
        parent: { title: parentTitle, Icon: ParentIcon },
        child: { title: child.title, icon: child.icon, path: child.path },
      });
    });
  });
  return map;
}

function Breadcrumbs({ showHome = true }) {
  const location = useLocation();
  const lookup = useMemo(() => buildLookup(MENU), []);

  const path = location.pathname || '/';

  // Build segments: Home -> Parent -> Child (when available)
  const segments = [];
  if (showHome) segments.push({ title: 'Home', path: '/', isLink: true });

  const info = lookup.get(path);
  if (info) {
    // parent
    segments.push({ title: info.parent.title, isLink: false, Icon: info.parent.Icon });
    // child (current page)
    segments.push({ title: info.child.title, path: info.child.path, isLink: true, icon: info.child.icon });
  } else {
    // fallback: show path segments
    const parts = path.split('/').filter(Boolean);
    let acc = '';
    parts.forEach((p, i) => {
      acc += `/${p}`;
      segments.push({ title: p.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()), path: acc, isLink: i !== parts.length - 1 });
    });
  }

  if (segments.length <= 1) return null;

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {segments.map((s, i) => (
        <span key={i} className={`breadcrumb-item ${s.isLink ? 'clickable' : 'current'}`}>
          {s.Icon && (
            <span className="breadcrumb-icon">
              {/* Parent icon is a component; child icon is a glyph */}
              {typeof s.Icon === 'function' ? <s.Icon /> : null}
            </span>
          )}
          {s.isLink && s.path ? (
            <Link to={s.path} className="breadcrumb-link">{s.title}</Link>
          ) : (
            <span className="breadcrumb-text">{s.title}</span>
          )}
          {i < segments.length - 1 && <span className="breadcrumb-sep">›</span>}
        </span>
      ))}
    </nav>
  );
}

export default Breadcrumbs;
