import React from "react";
import { useState } from "react";
import { useRouter} from "next/router";

const CreateEditTask = ({
    documentId = null,
    title="Create Task",
    task_name="", 
    description="", 
    notes="", 
    current_status="Not Started",
    date="2025-10-09"}) => {

    const [status, setStatus] = useState(current_status);
    const [taskName, setTaskName] = useState(task_name);
    const [taskDescription, setTaskDescription] = useState(description);
    const [taskNotes, setTaskNotes] = useState(notes);
    const [deadline, setDeadline] = useState(date);

    
    const router = useRouter();

    const options = [
        { value: "Not Started", label: "Not Started", color:"#d5d5d5" },
        { value: "In Progress", label: "In Progress", color:"#e5c7ff" },
        { value: "Completed", label: "Completed", color:"#b7d7a8" },
        { value: "On Hold", label: "On Hold", color:"#ffbc78" },
    ];

    // handles submission for create and edit tasks
    const handleSubmit = async (e) => {
        e.preventDefault();

        // grab token and userdocumentid
        const token = localStorage.getItem("token");
        const userDocumentId = localStorage.getItem("userDocumentId");

        if (!token || !userDocumentId) {
            console.error("No token or userDocumentId found in localStorage.");
            return;
        }

        const method = documentId ? "PUT" : "POST";

        const res = await fetch("/api/tasks", {
            method,
            headers: 
            { 
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                documentId,
                task_name: taskName,
                description: taskDescription,
                notes: taskNotes,
                status,
                date: deadline,
                userDocumentId,
            }),
        });

        const data = await res.json();

        if (res.ok) {
            console.log(`Task ${documentId ? "updated" : "created"}:`, data);

            if (documentId) {
            router.push("/tasks");
            } 
            else {
            setTaskName("");
            setTaskDescription("");
            setTaskNotes("");
            setStatus("Not Started");
            setDeadline("2025-10-09");
            }
        } else {
            console.error(`Error ${documentId ? "updating" : "creating"} task:`, data);
        }
        };

    return (
        <div className="create-task-container">
            <div className="title">{title}</div>
            <div className="create-task-form">
                {/* Task creation form elements will go here */}
                <form className="create-task-form" onSubmit={handleSubmit}>
                    <div className="content-wrapper">
                        <div className="left-content-wrapper">
                            {/* Task Name */}
                            <div className="input-field-title">Task Name</div>
                            <textarea 
                                type="text" 
                                placeholder="Enter task name" 
                                className="input-field" 
                                onChange={(e) => setTaskName(e.target.value)} 
                                value={taskName}
                            />

                            {/* Description */}
                            <div className="input-field-title">Description</div>
                            <textarea 
                                placeholder="Enter task description" 
                                className="input-field" 
                                onChange={(e) => setTaskDescription(e.target.value)} 
                                value={taskDescription}
                            />

                            {/* Notes */}
                            <div className="input-field-notes">Notes</div>
                            <textarea 
                                placeholder="Additional notes" 
                                className="input-field" 
                                onChange={(e) => setTaskNotes(e.target.value)}
                                value={taskNotes}
                            />

                            <div className="status-deadline-wrapper">
                                {/* Status Dropdown */}
                                <div className="dropdown-container">
                                    <div className="input-field-title">Status</div>
                                    <div
                                        className="custom-dropdown"
                                        style={{
                                            backgroundColor: options.find(option => option.value === status).color,
                                            borderRadius: "5px",
                                            color: "white",
                                            padding: "2px 5px",
                                            fontSize: "12px",
                                            textAlign: "center",
                                            cursor: "pointer",
                                        }}
                                        >
                                        <select
                                            value={status}
                                            onChange={(e) => setStatus(e.target.value)}
                                            className="status-dropdown"
                                            >
                                            {options.map((option) => (
                                                <option key={option.value} value={option.value}>
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Deadline */}
                                <div className="deadline-container">
                                    <div className="create-task-deadline">Deadline:</div>
                                    <input type="date" className="input-field" value={deadline} onChange={(e) => setDeadline(e.target.value)}/>
                                </div>
                            </div>
                        </div>

                        <div className="right-content-wrapper">
                            {/* Attach Images */}
                            <div className="create-task-images">Attach Images (Optional)</div>
                            <div 
                            className="dropzone" 
                            onClick={() => document.getElementById('fileUpload').click()}
                            >
                            <input id="fileUpload" type="file" multiple className="file-input" />
                            <div className="dropzone-content">
                                <span className="plus">+</span>
                                <span>Drag & Drop or Click to Upload</span>
                            </div>
                            </div>

                        </div>
                    </div>

                    <div className="button-wrapper">
                        <button type="submit" className="create-task-button">
                            {documentId ? "Save Changes" : "Create Task"}
                        </button>
                        <button type="button" className="cancel-task-button">Cancel</button>
                    </div>
                </form>

            </div>
            <style jsx>{`
                .create-task-container {
                    padding: 20px;
                    font-family: roboto, sans-serif;
                    display: flex;
                    flex-direction: column;
                    align-items: stretch;
                    justify-content: flex-start;
                    min-height: 80vh;
                    margin-top: 20px;
                    margin-bottom: 20px;
                    width: 100%;
                    max-width: 100%;
                }
                .title {
                    font-size: 24px;
                    font-weight: bold;
                    margin-bottom: 20px;
                }
                .create-task-form {
                    display: flex;
                    flex-direction: column;
                    width: 100%;
                    max-width: 1400px;
                }

                .content-wrapper {
                    display: flex;
                    flex-direction: row;
                    justify-content: space-between;
                    gap: 20px;
                }

                .status-container, .deadline-container {
                    display: flex;
                    flex-direction: column;
                }

                .left-content-wrapper {
                    flex: 2;
                    display: flex;
                    flex-direction: column;
                }

                .right-content-wrapper {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                }

                .button-wrapper {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 20px;
                    padding: 0 25%;
                }

                .input-field-title, .input-field-notes, .create-task-deadline, .create-task-images {
                    margin-top: 15px;
                    margin-bottom: 5px;
                    font-weight: 500;
                }
                .input-field {
                    width: 100%;
                    max-width: 800px;
                    resize: none;
                    padding: 10px;
                    margin-bottom: 10px;
                    border: 1px solid #ccc;
                    border-radius: 5px;
                    font-size: 14px;
                    font-family: roboto;
                    background-color: #f9f9f9;
                    color: #8a7b75;
                }
                input[type="date"]::-webkit-calendar-picker-indicator {
                    filter: invert(53%) sepia(10%) saturate(400%) hue-rotate(345deg) brightness(92%) contrast(90%);
                }

                .custom-dropdown {
                    margin-top: 15px;
                    margin-bottom: 10px;
                }
                .status-dropdown {
                    width: 100%;
                    border: none;
                    background: transparent;
                    color: black;
                    font-size: 12px;
                    cursor: pointer;
                }
                .status-dropdown:focus {
                    outline: none;
                }
                .create-task-button {
                    background-color: #4CAF50;
                    color: white;
                    padding: 10px;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 16px;
                    margin-top: 15px;
                }
                .create-task-button:hover {
                    background-color: #45a049;
                }
                .cancel-task-button {
                    background-color: #f44336;
                    color: white;
                    padding: 10px;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 16px;
                    margin-top: 10px;
                }
                .cancel-task-button:hover {
                    background-color: #da190b;
                }
                .status-deadline-wrapper {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0 10%
                }

                .dropzone {
                    border: 2px dashed #c0b5b1;
                    border-radius: 10px;
                    background-color: #faf8f7;
                    color: #8a7b75;
                    padding: 40px;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .dropzone:hover {
                    background-color: #f0ebe9;
                    border-color: #8a7b75;
                }
                .plus {
                    display: block;
                    font-size: 28px;
                    font-weight: bold;
                    margin-bottom: 10px;
                }
                .file-input {
                    display: none;
                }


                @container (max-width: 800px) {
                    .content-wrapper {
                        flex-direction: column;
                        gap: 10px;
                    }

                    .left-content-wrapper,
                    .right-content-wrapper {
                        width: 100%;
                    }

                    .status-deadline-wrapper {
                        flex-direction: column;
                        align-items: stretch;
                        padding: 0;
                        gap: 10px;
                    }

                }


            `}</style>
        </div>
    );
}

export default CreateEditTask;

