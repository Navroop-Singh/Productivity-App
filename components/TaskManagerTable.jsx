import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faToggleOff, faSearch, faSort, faPlus, faSliders } from "@fortawesome/free-solid-svg-icons"

export default function TaskManagerTable() {
  return (
    <div style={styles.header}>
      {/* Habit toggle button + Title */}
      <div style={styles.leftSection}>
        <FontAwesomeIcon icon={faToggleOff} style={styles.toggleIcon} />
        <h2 style={styles.title}>Habits</h2>
      </div>

      {/* Search Bar */}
      <div style={styles.searchContainer}>
        <FontAwesomeIcon icon={faSearch} style={styles.searchIcon} />
        <input type="text" placeholder="Search here...." style={styles.searchInput} />
      </div>

      {/* Icons */}
      <div style={styles.iconGroup}>
        <div style={styles.iconBox}>
          <FontAwesomeIcon icon={faSort} />
        </div>
        <div style={styles.iconBox}>
          <FontAwesomeIcon icon={faPlus} />
        </div>
        <div style={styles.iconBox}>
          <FontAwesomeIcon icon={faSliders} />
        </div>
      </div>
    </div>
  )
}

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 20px",
    backgroundColor: "#FFFFFF",
    borderBottom: "1px solid #eee",
    fontFamily: "'Roboto', sans-serif",
  },
  leftSection: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  toggleIcon: {
    color: "#2B7FFF",
    fontSize: "20px",
    cursor: "pointer",
  },
  title: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#000000",
    margin: 0,
  },
  searchContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    position: "relative",
  },
  searchIcon: {
    position: "absolute",
    left: "calc(20% + 12px)",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#9D9D9D",
    fontSize: "14px",
    pointerEvents: "none",
  },
  searchInput: {
    width: "60%",
    padding: "8px 14px 8px 36px",
    borderRadius: "10px",
    backgroundColor: "#fff",
    color: "#111",
    border: "1px solid #9D9D9D",
    fontSize: "14px",
    outline: "none",
  },
  iconGroup: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  iconBox: {
    backgroundColor: "#2B7FFF",
    color: "#FFFFFF",
    borderRadius: "6px",
    padding: "8px",
    cursor: "pointer",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "32px",
    height: "32px",
  },
}
