import { useState } from 'react';

export default function Task_Manager_Sort_popup({ onApply, onCancel }) {
  // nothing selected initially
  const [selectedSort, setSelectedSort] = useState(null);

  const sortOptions = [
    { value: 'name', label: 'By name (A–Z)' },
    { value: 'deadline', label: 'By deadline (soonest first)' },
    { value: 'dateAdded', label: 'Date Added' },
  ];

  const handleApply = () => {
    if (selectedSort && onApply) {
      onApply(selectedSort);
    }
  };

  return (
    <div style={styles.popupContainer}>
      <h2 style={styles.title}>Sort</h2>

      <div style={styles.optionList}>
        {sortOptions.map((option) => (
          <label key={option.value} style={styles.option}>
            <span
              onClick={() => setSelectedSort(option.value)}
              style={{
                ...styles.radioCircle,
                backgroundColor:
                  selectedSort === option.value ? '#252577' : '#D8D8D8',
              }}
            />
            <span style={styles.labelText}>{option.label}</span>
          </label>
        ))}
      </div>

      <div style={styles.actions}>
        <button
          style={{
            ...styles.button,
            ...styles.applyBtn,
            opacity: selectedSort ? 1 : 0.5,
            cursor: selectedSort ? 'pointer' : 'not-allowed',
          }}
          disabled={!selectedSort}
          onClick={handleApply}
        >
          Apply
        </button>
        <button style={{ ...styles.button, ...styles.cancelBtn }} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

const styles = {
  popupContainer: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
    width: '260px',
    fontFamily: "'Roboto Mono', monospace",
    color: '#292875',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#292875',
    marginBottom: '20px',
  },
  optionList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    marginBottom: '24px',
  },
  option: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
  },
  radioCircle: {
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    display: 'inline-block',
    marginRight: '10px',
    transition: 'background-color 0.2s',
  },
  labelText: {
    fontFamily: "'Roboto Mono', monospace",
    fontWeight: '400',
    fontSize: '0.95rem',
    color: '#292875',
  },
  actions: {
    display: 'flex',
    justifyContent: 'space-between',
  },
  button: {
    border: 'none',
    borderRadius: '20px',
    padding: '8px 18px',
    cursor: 'pointer',
    fontFamily: "'Roboto Mono', monospace",
    fontWeight: '700',
    fontSize: '0.9rem',
    backgroundColor: '#9C89B8',
    color: '#FFFFFF',
  },
  applyBtn: {
    backgroundColor: '#9C89B8',
  },
  cancelBtn: {
    backgroundColor: '#9C89B8',
  },
};