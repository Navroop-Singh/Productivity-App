export default function Task_Manager_Filter_popup() {
  return (
    <div style={styles.popupContainer}>
      <div style={styles.content}>
        <h1 style={styles.title}>Filter</h1>

        <div style={styles.section}>
          <h2 style={styles.subtitle}>Status</h2>
          <ul style={styles.list}>
            <li><input type="checkbox" /> Not Started</li>
            <li><input type="checkbox" /> In Progress</li>
            <li><input type="checkbox" /> Stuck</li>
            <li><input type="checkbox" /> Completed</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.subtitle}>Status</h2>
          <ul style={styles.list}>
            <li><input type="checkbox" /> Today</li>
            <li><input type="checkbox" /> This week</li>
            <li><input type="checkbox" /> This Month</li>
            <li><input type="checkbox" /> Overdue</li>
          </ul>
        </div>
      </div>

      {/* ✅ Button Section */}
      <div style={styles.buttonContainer}>
        <button style={styles.applyButton}>Apply</button>
        <button style={styles.cancelButton}>Cancel</button>
      </div>
    </div>
  );
}

const styles = {
  popupContainer: {
    position: "fixed",
    
    left: "280px",
    width: "526px",
    height: "785px",
    backgroundColor: "white",
    borderRadius: "16px",
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
    fontFamily: "'Roboto Mono', monospace",
    color: "#292875",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between", // ✅ keeps buttons at the bottom
    padding: "40px",
  },
  title: {
    fontSize: "50px",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: "25px",
    fontWeight: "bold",
    marginTop: "30px",
    marginBottom: "10px",
  },
  list: {
    listStyle: "none",
    paddingLeft: "0",
    lineHeight: "2",
    fontSize: "25px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
  },
  applyButton: {
    backgroundColor: "#a197c5",
    color: "white",
    border: "none",
    borderRadius: "30px",
    padding: "10px 30px",
    fontSize: "20px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  cancelButton: {
    backgroundColor: "#a197c5",
    color: "white",
    border: "none",
    borderRadius: "30px",
    padding: "10px 30px",
    fontSize: "20px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};
