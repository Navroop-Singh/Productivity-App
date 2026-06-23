import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClipboard,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";
import { useMediaQuery } from "react-responsive";

const TaskListWidget = ({ tasks = [], setTasks, loading }) => {
  const isMobile = useMediaQuery({ query: "(max-width: 758px)" });

  const statusOptions = [
    { value: "not started", label: "Not Started", color: "#989797" },
    { value: "in progress", label: "In Progress", color: "#AC6C13" },
    { value: "completed", label: "Completed", color: "#00A83B" },
  ];

  // Helper: Capitalize words
  const capitalizeStatus = (status) =>
    status
      .split(" ")
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join(" ");

  // ------------------------------
  // Update status dropdown
  // ------------------------------
  const updateStatus = async (taskId, newStatus) => {
    const capitalizedStatus = capitalizeStatus(newStatus);

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: capitalizedStatus,
              entryStatus: capitalizedStatus,
            }
          : task
      )
    );

    try {
      const token = localStorage.getItem("jwt");
      const userDocumentId = localStorage.getItem("userDocumentId");

      await fetch("/api/tasks", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          documentId: taskId,
          status: capitalizedStatus,
          userDocumentId,
        }),
      });
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  // ------------------------------
  // Toggle status via icon
  // ------------------------------
  const toggleStatus = async (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    const currentStatus = task.status || "Not Started";
    const newStatus =
      currentStatus === "Completed" ? "In Progress" : "Completed";

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus, entryStatus: newStatus }
          : task
      )
    );

    try {
      const token = localStorage.getItem("jwt");
      const userDocumentId = localStorage.getItem("userDocumentId");

      await fetch("/api/tasks", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          documentId: taskId,
          status: newStatus,
          userDocumentId,
        }),
      });
    } catch (error) {
      console.error("Failed to toggle task:", error);
    }
  };

  return (
    <>
      <div className="container">
        {isMobile && <h1>Tasks Info</h1>}

        <ul className="header-ul">
          <li className="header-li">Tasks</li>
          <li className="header-li status">Status</li>
          {isMobile ? (
            <li className="header-li status">Deadline</li>
          ) : (
            <li className="header-li status">Mark Completed</li>
          )}
        </ul>

        {loading && (
          <p style={{ padding: "1em", textAlign: "center" }}>
            Loading tasks...
          </p>
        )}

        {!loading && tasks.length === 0 && (
          <p style={{ padding: "1em", textAlign: "center", color: "#666" }}>
            No tasks available
          </p>
        )}

        {tasks.slice(-3).map((task) => {
          const taskStatusCapitalized =
            task.status || task.entryStatus || "Not Started";

          const taskStatusValue = taskStatusCapitalized.toLowerCase();

          return (
            <ul className="list-ul" key={task.id}>
              <li className="list-li">{task.name}</li>

              <li className="list-li status">
                <select
                  value={taskStatusValue}
                  onChange={(e) => updateStatus(task.id, e.target.value)}
                  style={{
                    backgroundColor: statusOptions.find(
                      (o) => o.value === taskStatusValue
                    )?.color,
                    color: "white",
                    padding: isMobile ? "1px 2.5px" : "2px 5px",
                    fontSize: isMobile ? "6px" : "12px",
                    textAlign: "center",
                    cursor: "pointer",
                  }}
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </li>

              {isMobile ? (
                <li className="list-li status">{task.deadline}</li>
              ) : (
                <li className="list-li status">
                  <FontAwesomeIcon
                    icon={
                      taskStatusCapitalized === "Completed"
                        ? faClipboardCheck
                        : faClipboard
                    }
                    style={{
                      cursor: "pointer",
                      color:
                        taskStatusCapitalized === "Completed"
                          ? "green"
                          : "gray",
                      height: "20px",
                    }}
                    onClick={() => toggleStatus(task.id)}
                  />
                </li>
              )}
            </ul>
          );
        })}
      </div>

      <style jsx>{`
        .container {
          border: 1px solid #6d6d6d;
          border-radius: 10px;
          padding: 1em;
          height: 264px;
        }
        .header-ul,
        .list-ul {
          list-style: none;
          display: flex;
          padding: 1em;
          color: #000000;
        }
        .header-li,
        .list-li {
          flex: 1;
        }
        .header-li {
          color: #222222;
          font-size: 13px;
        }
        .status {
          max-width: 30%;
          text-align: center;
        }
        @media (max-width: 758px) {
          .container {
            padding: 0.5em;
            margin: 0.5em;
            border: 1px solid #6d6d6d;
          }
          .header-li {
            font-size: 9px;
          }
          .list-li {
            font-size: 11px;
          }
          .header-ul,
          .list-ul {
            list-style: none;
            display: flex;
            padding: 0.5em;
            align-items: center;
          }
          .header-li,
          .list-li {
            flex: 1;
            display: flex;
            text-align: center;
            font-size: 11px;
          }
          .header-li {
            font-size: 9px;
            font-weight: 500;
            text-align: left;
          }
          .list-li {
            text-align: left;
            margin-left: 5px;
          }
          .status {
            max-width: 25%;
          }
        }
      `}</style>
    </>
  );
};

export default TaskListWidget;
