import React from 'react';

function SearchBar({ value, onChange, placeholder }) {
    return (
        <div className="search-bar" style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
            <input
                type="text"
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder || 'Search courses...'}
                style={{
                    flex: 1,
                    padding: '10px 16px',
                    borderRadius: 20,
                    border: '1px solid #e0e0e0',
                    fontSize: 16,
                    outline: 'none',
                }}
            />
        </div>
    );
}

export default SearchBar;
