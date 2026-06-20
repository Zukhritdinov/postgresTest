import React from 'react';

export default function MarkdownRenderer({ text }) {
  if (!text) return null;

  // Split by code blocks first
  const parts = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className="theory-card-content">
      {parts.map((part, index) => {
        // Handle code blocks
        if (part.startsWith('```')) {
          const lines = part.split('\n');
          const lang = lines[0].replace('```', '').trim();
          const code = lines.slice(1, -1).join('\n');
          return (
            <pre key={index} style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                top: '6px',
                right: '12px',
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase'
              }}>{lang || 'sql'}</span>
              <code>{code}</code>
            </pre>
          );
        }

        // Handle normal lines
        const lines = part.split('\n');
        let inAlert = false;
        let alertType = 'note'; // note, warning, caution
        let alertLines = [];
        const renderedElements = [];

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];

          // Handle GitHub alerts: > [!NOTE], > [!WARNING], > [!CAUTION]
          if (line.trim().startsWith('> [!')) {
            inAlert = true;
            if (line.includes('WARNING')) alertType = 'warning';
            else if (line.includes('CAUTION') || line.includes('DANGER')) alertType = 'danger';
            else alertType = 'note';
            continue;
          }

          if (inAlert) {
            if (line.trim().startsWith('>') || line.trim() === '') {
              // Strip leading '>'
              alertLines.push(line.replace(/^\s*>\s*/, ''));
              continue;
            } else {
              // End of alert
              renderedElements.push(
                <div key={`alert-${i}`} className={`alert-box ${alertType}`}>
                  <strong>{alertType === 'warning' ? '⚠️ DIQQAT!' : alertType === 'danger' ? '🚨 XAVF!' : '💡 ESLATMA:'}</strong>
                  <p style={{ margin: '8px 0 0 0', fontSize: '0.95rem' }}>
                    {parseInlineStyles(alertLines.join('\n'))}
                  </p>
                </div>
              );
              alertLines = [];
              inAlert = false;
            }
          }

          // Handle headers
          if (line.startsWith('### ')) {
            renderedElements.push(<h3 key={i}>{parseInlineStyles(line.slice(4))}</h3>);
          } else if (line.startsWith('#### ')) {
            renderedElements.push(<h4 key={i}>{parseInlineStyles(line.slice(5))}</h4>);
          } else if (line.startsWith('* ')) {
            renderedElements.push(<li key={i}>{parseInlineStyles(line.slice(2))}</li>);
          } else if (line.trim() !== '') {
            renderedElements.push(<p key={i}>{parseInlineStyles(line)}</p>);
          }
        }

        // Clean up remaining alert lines
        if (inAlert && alertLines.length > 0) {
          renderedElements.push(
            <div key={`alert-end`} className={`alert-box ${alertType}`}>
              <strong>{alertType === 'warning' ? '⚠️ DIQQAT!' : alertType === 'danger' ? '🚨 XAVF!' : '💡 ESLATMA:'}</strong>
              <p style={{ margin: '8px 0 0 0', fontSize: '0.95rem' }}>
                {parseInlineStyles(alertLines.join('\n'))}
              </p>
            </div>
          );
        }

        return <div key={index}>{renderedElements}</div>;
      })}
    </div>
  );
}

// Simple parser for **bold**, `inline code`
function parseInlineStyles(line) {
  // Regex to match **bold** and `code`
  const parts = line.split(/(\*\*.*?\*\*|`.*?`)/g);
  
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}
