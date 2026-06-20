import React from 'react';

export default function LiveDatabase({ dbState, onResetDemo }) {
  const tableNames = Object.keys(dbState);

  return (
    <aside className="db-visualizer">
      <div className="db-title">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
          <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
          <path d="M3 5V19A9 3 0 0 0 21 19V5"></path>
          <path d="M3 12A9 3 0 0 0 21 12"></path>
        </svg>
        <span>Jonli Baza (Live DB)</span>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '-12px' }}>
        Sizning SQL so'rovlaringiz natijasida bazaning real vaqtdagi holati:
      </p>

      {tableNames.length === 0 ? (
        <div style={{
          padding: '24px',
          textAlign: 'center',
          borderRadius: '12px',
          border: '1px dashed var(--border-color)',
          background: 'rgba(255, 255, 255, 0.01)',
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          marginTop: '20px'
        }}>
          <span>Hozirda ma'lumotlar bazasida jadvallar mavjud emas.</span>
          <p style={{ fontSize: '0.8rem' }}>
            Jadval yaratish uchun darslarni boshlang yoki pastdagi tugma orqali demo bazani avtomatik yarating.
          </p>
          <button 
            className="glowing-btn" 
            onClick={onResetDemo}
            style={{ fontSize: '0.8rem', padding: '8px 12px', alignSelf: 'center', marginTop: '8px' }}
          >
            Demo Baza Yaratish
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {tableNames.map(name => {
            const table = dbState[name];
            return (
              <div key={name} className="table-card animate-fade-in">
                <div className="table-card-header">
                  <span style={{ color: 'var(--text-main)', fontWeight: '700', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="3" y1="9" x2="21" y2="9"></line>
                      <line x1="3" y1="15" x2="21" y2="15"></line>
                      <line x1="12" y1="9" x2="12" y2="21"></line>
                    </svg>
                    {name}
                  </span>
                  <span className="badge badge-blue">{table.rows.length} qator</span>
                </div>
                
                <div className="table-columns-meta">
                  {table.columns.map(col => (
                    <span key={col.name} className={`col-badge ${col.primaryKey ? 'pk' : ''}`}>
                      {col.name} <span style={{ opacity: 0.6 }}>{col.type}</span>
                      {col.primaryKey && ' 🔑'}
                    </span>
                  ))}
                </div>

                <div className="table-visual-rows">
                  {table.rows.length === 0 ? (
                    <div style={{ padding: '12px', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Jadval bo'sh (qatorlar yo'q)
                    </div>
                  ) : (
                    <div style={{ overflowX: 'auto' }}>
                      <table className="sql-table" style={{ fontSize: '0.8rem' }}>
                        <thead>
                          <tr>
                            {table.columns.map(col => (
                              <th key={col.name} style={{ padding: '6px 10px' }}>{col.name}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {table.rows.map((row, idx) => (
                            <tr key={idx}>
                              {table.columns.map(col => (
                                <td key={col.name} style={{ padding: '6px 10px' }}>
                                  {row[col.name] === null ? (
                                    <span style={{ color: 'var(--danger)', fontStyle: 'italic', opacity: 0.5 }}>NULL</span>
                                  ) : (
                                    String(row[col.name])
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          
          <button 
            className="btn-secondary" 
            onClick={onResetDemo}
            style={{ fontSize: '0.8rem', padding: '8px 12px', marginTop: '10px' }}
          >
            Ma'lumotlarni Qayta Tiklash
          </button>
        </div>
      )}
    </aside>
  );
}
