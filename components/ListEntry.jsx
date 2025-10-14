import React, {useState} from "react";
import PropTypes from "prop-types";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPen } from "@fortawesome/free-solid-svg-icons";



const ListEntry = ({task_name = "Sample Task", due_date = "2024-12-31", description = "This is a sample description.", notes = "These are sample notes."}) => {
    const [status, setStatus] = useState("not-started");

    const options = [
        { value: "not-started", label: "Not Started", color:"gray" },
        { value: "in-progress", label: "In Progress", color:"yellow" },
        { value: "completed", label: "Completed", color:"green" },
        { value: "on-hold", label: "On Hold", color:"orange" },
    ];
    return (
        <div className="list-entry">
            <ul className="list_entry_ul">
                <li className="list-item">{task_name}</li>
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
                <li className="list-item">{due_date}</li>
                <li className="list-item">{description}</li>
                <li className="list-item">{notes}</li>
                <li className="list-item">
                    <FontAwesomeIcon icon={faPen} style={{cursor: "pointer", color: "#007bff"}} />
                    <FontAwesomeIcon icon={faTrash} style={{cursor: "pointer", color: "#dc3545"}} />
                </li>
            </ul>

            <style jsx>{`
                .list-entry {
                    width: 100%;
                    border-bottom: 1px solid #ccc;
                    padding: 10px 0;
                }
                .list_entry_ul {
                    list-style: none;
                    display: flex;
                    justify-content: space-between;
                    padding: 0;
                    margin: 0;
                }
                .list_entry_ul li {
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
    task_name: PropTypes.string,
    due_date: PropTypes.string,
    description: PropTypes.string,
    notes: PropTypes.string,
};

export default ListEntry;