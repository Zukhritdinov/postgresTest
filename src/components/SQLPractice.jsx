import React, { useState, useEffect } from 'react';
import { executeSql, checkAnswers } from '../utils/sqlSimulator';

export default function SQLPractice({ practice, dbState, updateDbState, onCompleted }) {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [isPassed, setIsPassed] = useState(false);

  // Reset editor state when topic practice changes
  useEffect(() => {
    setQuery('');
    setResult(null);
    setError(null);
    setMessage(null);
    setShowHint(false);
    setIsPassed(false);
  }, [practice]);

  const handleRunQuery = () => {
    if (!query.trim()) {
      setError("Iltimos, SQL so'rovingizni yozing.");
      setResult(null);
      setMessage(null);
      return;
    }

    // Execute query
    const res = executeSql(dbState, query);

    if (res.error) {
      setError(res.error);
      setResult(null);
      setMessage(null);
    } else {
      setError(null);
      setResult(res.result);
      setMessage(res.message);
      
      // Update the parent DB state (in case of INSERT, UPDATE, DELETE, ALTER, CREATE, etc.)
      updateDbState(res.dbState);
    }
  };

  const handleCheckAnswer = () => {
    if (!query.trim()) {
      setError("Iltimos, avval SQL so'rovini yozing.");
      return;
    }

    // Run checkAnswers on current database state before changes
    const validation = checkAnswers(dbState, query, practice.expectedQuery);

    if (validation.isCorrect) {
      setIsPassed(true);
      setError(null);
      
      // Execute the query on the database so the visualizer updates
      const res = executeSql(dbState, query);
      if (!res.error) {
        updateDbState(res.dbState);
        setResult(res.result);
      }
      
      onCompleted(true);
    } else {
      setIsPassed(false);
      setError(validation.error || "Natija kutilganidek chiqmadi. Iltimos, so'rovni va shartlarni tekshirib ko'ring.");
    }
  };

  return (
    <div className="practice-container glass-panel animate-slide-in">
      <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '8px', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
        Amaliy SQL Mashqi
      </h3>

      <div className="practice-instructions">
        <strong>Vazifa:</strong> {practice.instructions}
      </div>

      <div className="editor-container">
        <div className="editor-header">
          <span>PostgreSQL Muharriri (console)</span>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem' }}>Foydalanuvchi: postgres</span>
        </div>
        <textarea
          className="editor-textarea"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Bu yerga SQL so'rovini yozing... (masalan, SELECT * FROM ...;)"
          spellCheck="false"
        />
      </div>

      <div className="action-row">
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className="glowing-btn" 
            onClick={handleRunQuery}
            style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', color: '#fff', boxShadow: 'none' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            Kodni Run Qilish
          </button>
          
          <button className="glowing-btn" onClick={handleCheckAnswer}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            Tekshirish
          </button>
        </div>

        <button 
          className="btn-secondary" 
          onClick={() => setShowHint(!showHint)}
          style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
          {showHint ? "Yordamni yopish" : "Yordam (Hint)"}
        </button>
      </div>

      {showHint && (
        <div style={{
          padding: '12px 16px',
          background: 'rgba(245, 158, 11, 0.05)',
          border: '1px solid rgba(245, 158, 11, 0.2)',
          borderRadius: '10px',
          color: 'var(--warning)',
          fontSize: '0.9rem',
          lineHeight: '1.5'
        }} className="animate-fade-in">
          💡 <strong>Maslahat:</strong> {practice.hint}
          <div style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            To'g'ri SQL javob namunasi: <code style={{ color: 'var(--warning)', background: 'rgba(245, 158, 11, 0.1)', padding: '2px 4px', borderRadius: '4px' }}>{practice.expectedQuery}</code>
          </div>
        </div>
      )}

      {/* Answer Status feedback */}
      {isPassed && (
        <div className="feedback-msg success">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <div>
            <strong>To'g'ri javob!</strong> {practice.successMessage || "Topshiriq muvaffaqiyatli bajarildi."}
          </div>
        </div>
      )}

      {error && (
        <div className="feedback-msg error animate-fade-in">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="15" y1="9" x2="9" y2="15"></line>
            <line x1="9" y1="9" x2="15" y2="15"></line>
          </svg>
          <div>
            <strong>Xatolik:</strong> {error}
          </div>
        </div>
      )}

      {/* Query Data Output */}
      {result && (
        <div className="results-card glass-panel animate-fade-in" style={{ background: 'rgba(0, 0, 0, 0.1)' }}>
          <div className="results-title">Natija (Console Data Output)</div>
          {message && <div style={{ fontSize: '0.85rem', color: 'var(--success)', marginBottom: '10px' }}>{message}</div>}
          
          {result.rows.length === 0 ? (
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic', padding: '10px' }}>
              So'rov bo'sh natija qaytardi.
            </div>
          ) : (
            <div className="results-table-container">
              <table className="sql-table">
                <thead>
                  <tr>
                    {result.columns.map((col, index) => (
                      <th key={index}>{col.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row, rIndex) => (
                    <tr key={rIndex}>
                      {result.columns.map((col, cIndex) => (
                        <td key={cIndex}>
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
      )}
    </div>
  );
}
