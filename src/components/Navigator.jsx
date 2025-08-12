import React from 'react';

export default function Navigator({ currentPage, setCurrentPage }) {
  const navItems = [
    { id: 'project', label: 'פרויקט', icon: '📐' },
    { id: 'tasks', label: 'משימות', icon: '✅' },
    { id: 'stats', label: 'סטטיסטיקות', icon: '📊' },
    { id: 'gantt', label: 'לוח זמנים', icon: '📅' },
  ];

  return (
    <div style={{ 
      position: 'fixed', bottom: 0, width: '100%', background: '#fff',
      display: 'flex', justifyContent: 'space-around', borderTop: '1px solid #ccc', padding: '8px 0'
    }}>
      {navItems.map(item => (
        <div key={item.id} 
             style={{ textAlign: 'center', cursor: 'pointer', color: currentPage === item.id ? '#ff9800' : '#555' }}
             onClick={() => setCurrentPage(item.id)}>
          <div style={{ fontSize: '20px' }}>{item.icon}</div>
          <div style={{ fontSize: '12px' }}>{item.label}</div>
        </div>
      ))}
    </div>
  );
}
