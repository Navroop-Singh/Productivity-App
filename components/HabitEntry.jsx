import { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faToggleOn, faSort, faPlus, faSliders } from "@fortawesome/free-solid-svg-icons";

export default function Task_Manager_Table_Mobile() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div style={styles.container}>
      <div style={styles.toggleContainer}>
        <button style={styles.toggleButton}>
          <FontAwesomeIcon icon={faToggleOn} style={{ color: '#2B7FFF' }} />
        </button>
      </div>

      <h2 style={styles.title}>Habit</h2>

      <div style={styles.searchContainer}>
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search here..."
          style={styles.searchInput}
        />
      </div>

      <div style={styles.iconContainer}>
        <button style={styles.iconButton}>
          <FontAwesomeIcon icon={faSort} style={{ color: '#FFFFFF' }} />
        </button>
        <button style={styles.iconButton}>
          <FontAwesomeIcon icon={faPlus} style={{ color: '#FFFFFF' }} />
        </button>
        <button style={styles.iconButton}>
          <FontAwesomeIcon icon={faSliders} style={{ color: '#FFFFFF' }} />
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '10px',
    backgroundColor: '#FFFFFF',
  },
  toggleContainer: {
    marginBottom: '10px',
  },
  toggleButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '20px',
  },
  title: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#000000',
    marginBottom: '10px',
  },
  searchContainer: {
    marginBottom: '10px',
  },
  searchInput: {
    padding: '8px',
    width: '100%',
    border: '1px solid #ccc',
    borderRadius: '20px',
    fontSize: '14px',
    outline: 'none',
  },
  iconContainer: {
    display: 'flex',
    gap: '8px',
  },
  iconButton: {
    backgroundColor: '#2B7FFF',
    border: 'none',
    borderRadius: '50%',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
};
