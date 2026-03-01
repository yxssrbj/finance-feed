// SearchBar.jsx
export default function SearchBar({ value, onChange, placeholder = "Search news..." }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#111827',
      border: '1px solid #1e3a5f',
      borderRadius: '6px',
      padding: '8px 14px',
      gap: '10px',
      maxWidth: '600px',
      margin: '0 auto 20px auto',
      transition: 'border-color 0.2s',
    }}
      onFocus={e => e.currentTarget.style.borderColor = '#06b6d4'}
      onBlur={e => e.currentTarget.style.borderColor = '#1e3a5f'}
    >
      
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>

      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          background: 'none',
          border: 'none',
          outline: 'none',
          color: '#e2e8f0',
          fontSize: '14px',
          width: '100%',
          caretColor: '#06b6d4',
        }}
      />

      
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            background: 'none',
            border: 'none',
            color: '#94a3b8',
            cursor: 'pointer',
            padding: '0',
            fontSize: '18px',
            lineHeight: 1,
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}