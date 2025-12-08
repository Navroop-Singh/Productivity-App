import React, {useState} from "react";
import PropTypes from "prop-types";
import {useMediaQuery} from 'react-responsive';
import { useRouter } from "next/router";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPen } from "@fortawesome/free-solid-svg-icons";


const ListEntry = ({
    documentId,
    task_name = "Sample Task", 
    due_date = "2024-12-31", 
    description = "This is a sample description.", 
    notes = "These are sample notes.",
    status: initialStatus = "not-started",
}) => {
    const router = useRouter();
    const isMobile = useMediaQuery({ query: '(max-width: 600px)' });
    const [status, setStatus] = useState(initialStatus || "not-started");

    const options = [
        { value: "Not Started", label: "Not Started", color:"#d5d5d5" },
        { value: "In Progress", label: "In Progress", color:"#e5c7ff" },
        { value: "Completed", label: "Completed", color:"#b7d7a8" },
        { value: "On Hold", label: "On Hold", color:"#ffbc78" },
    ];

    const handleEdit = () => {
        if (!documentId) {
            console.warn("No documentId provided for this task.");
            return;
        }
        router.push(`/tasks/edit-task?documentId=${documentId}`);
    };

    const handleDelete = async () => {
        if (!documentId) return;

        try {
            const token = localStorage.getItem("jwt"); 
            const userDocumentId = localStorage.getItem("userDocumentId"); 

            const res = await fetch("/api/tasks", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ documentId, userDocumentId }),
            });

            const data = await res.json();
            if (!res.ok) {
                console.error("Failed to delete task:", data);
                alert("Error deleting task: " + data.error);
                return;
            }

            alert("Task deleted successfully!");
            router.reload(); 
        } catch (err) {
            console.error("Error deleting task:", err);
            alert("Error deleting task");
        }
    };


    return (
        <div className="list-entry">
            <ul className="list-entry-ul">
                {/* Task Title */}
                <li className="list-item">
                    <div className="title-wrapper">
                        
                        {task_name}
                        {isMobile && (
                            <div className="button-container">
                            <FontAwesomeIcon icon={faPen} onClick={handleEdit} style={{cursor: "pointer", color: "#007bff"}} />
                            <FontAwesomeIcon icon={faTrash} onClick={handleDelete} style={{cursor: "pointer", color: "#dc3545"}} />
                        </div>
                    ) }
                    </div>
                </li>
                {/* Status Dropdown */}
                <li className="list-item">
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

                </li>
                
                {/* Due Date */}
                <li className="list-item">{due_date}</li>
                
                {/* Description */}
                <li className="list-item">{description}</li>
                
                {/* Notes */}
                <li className="list-item">
                    <div className="notes-container">
                        {notes}
                    </div>
                </li>
                
                {/* Edit/Delete */}
                {!isMobile && (

                    <li className="list-item">
                        <FontAwesomeIcon icon={faPen} onClick={handleEdit} style={{cursor: "pointer", color: "#007bff"}} />
                        <FontAwesomeIcon icon={faTrash} onClick={handleDelete} style={{cursor: "pointer", color: "#dc3545"}} />
                    </li>
                ) }
            </ul>

            <style jsx>{`
                .list-entry {
                    width: 100%;
                    border-bottom: 1px solid #ccc;
                    padding: 10px 0;
                }
                .list-entry-ul {
                    list-style: none;
                    display: flex;
                    justify-content: space-between;
                    padding: 0;
                    margin: 0;
                }
                .list-entry-ul li {
                    flex: 1;
                    text-align: center;
                }
                .list-item {
                    padding: 0 10px;
                    font-family: roboto;
                    font-size: 12px;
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

                @media (max-width: 600px) {
                    .list-entry {
                        max-width: 260px;
                        margin: auto;
                        padding: 10px;
                        border: 1px solid #ccc;
                        border-radius: 5px;
                        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.25);
                    }
                    .list-entry-ul {
                        flex-direction: column;
                        align-items: flex-start;
                    }
                    .list-entry-ul li {
                        text-align: left;
                        margin-bottom: 5px;
                        display: flex;
                        justify-content: space-between;
                        width: 100%;
                    }
                    .title-wrapper{
                        font-size: 16px;
                        font-weight: bold;
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        width: 100%;
                        flex-direction: row;
                    }
                    .button-container {
                        display: flex;
                        gap: 10px;
                    }
                    
                    .notes-container{
                        background-color: #ededed;
                        padding: 5px;
                        border-radius: 5px;
                    }
                }
            `}</style>
        </div>
    );
};

// ListEntry.defaultProps = {
//     task_name: "Sample Task",
//     due_date: "2024-12-31",
//     description: "This is a sample description.",
//     notes: "These are sample notes.",
// };
ListEntry.propTypes = {
    documentId: PropTypes.string,
    task_name: PropTypes.string,
    due_date: PropTypes.string,
    description: PropTypes.string,
    notes: PropTypes.string,
    status: PropTypes.string,
};

export default ListEntry;