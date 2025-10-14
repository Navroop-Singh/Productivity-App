import React, {useState} from "react";
import PropTypes from "prop-types";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus, faRotateLeft, faPen, faTrash } from "@fortawesome/free-solid-svg-icons";


const HabitEntry = ({habit_name = "Sample Habit", target = 45, progress = 27, description = "This is a sample description"}) => {
    const [status, setStatus] = useState("daily");

    const options = [
        { value: "daily", label: "Daily", color:"#91eb2bff" },
        { value: "Weekly", label: "Weekly", color:"#e7cb2eff" },
        { value: "Monthly", label: "Monthly", color:"#b3b4ffff" },
    ];
    return (
        <div className="list-entry">
            <ul className="list_entry_ul">
                <li className="list-item">{habit_name}</li>
                <li className="list-item">{target}</li>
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
                <li className="list-item">
                    {progress}
                    <FontAwesomeIcon icon={faPlus} style={{cursor: "pointer", color: "#28a745", marginLeft: "5px"}} />
                    <FontAwesomeIcon icon={faMinus} style={{cursor: "pointer", color: "#dc3545", marginLeft: "5px"}} />
                    <FontAwesomeIcon icon={faRotateLeft} style={{cursor: "pointer", color: "#007bff", marginLeft: "5px"}} />
                </li>
                <li className="list-item">{description}</li>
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
                    justify-content: center;
                    align-items: center;
                    
                    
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

HabitEntry.propTypes = {
    habit_name: PropTypes.string,
    target: PropTypes.number,
    progress: PropTypes.number,
    description: PropTypes.string,
};

export default HabitEntry;