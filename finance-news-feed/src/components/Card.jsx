// NewsCard.jsx
const pulseStyle = `
  @keyframes pulse {
    0% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.6); opacity: 0.4; }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes ping {
    0% { transform: scale(1); opacity: 0.8; }
    100% { transform: scale(2.5); opacity: 0; }
  }

  .dot-wrapper {
    position: relative;
    width: 10px;
    height: 10px;
    flex-shrink: 0;
  }

  .dot-ping {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background-color: #06b6d4;
    animation: ping 1.5s ease-out infinite;
  }

  .dot-core {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background-color: #06b6d4;
    animation: pulse 1.5s ease-in-out infinite;
  }
`

export default function NewsCard({ source, headline, time, isBreaking, categories }) {
  return (
    <>
      <style>{pulseStyle}</style>
      <div style={{
        width:'900px',
        backgroundColor: isBreaking ? '#111827' : '#111827',
        borderLeft: `3px solid ${isBreaking ? '#ef4444' : '#06b6d4'}` ,
        padding: '12px 16px',
        marginBottom: '8px',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>

        {/* Pulsing dot */}
        <div className="dot-wrapper">
          <div className="dot-ping"  style={{ backgroundColor: isBreaking ? '#ef4444' : '#06b6d4' }} />
          <div className="dot-core"  style={{ backgroundColor: isBreaking ? '#ef4444' : '#06b6d4' }} />
        </div>

        {/* Text content */}
        <div style={{ textAlign: 'left' }}>
          <p style={{ margin: 0, fontSize: '18px', color: '#e2e8f0' }}>{headline}</p>
          <span style={{ fontSize: '11px', color: '#94a3b8' }}>{time} · {source}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
  
  

  {categories.map(cat => (
    <span key={cat} style={{
      fontSize: '10px',
      fontWeight: '700',
      color: '#0a0f1e',
      backgroundColor: ` ${isBreaking ? '#ef4444' : '#06b6d4'}`,
      padding: '1px 6px',
      borderRadius: '3px',
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    }}>
      {cat}
    </span>
  ))}

</div>

      </div>
    </>
  )
}