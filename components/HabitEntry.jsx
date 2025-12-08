import React, {useState} from "react";
import PropTypes from "prop-types";
import {useMediaQuery} from 'react-responsive';

import { useRouter } from "next/router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus, faRotateLeft, faPen, faTrash } from "@fortawesome/free-solid-svg-icons";


const HabitEntry = ({
    documentId,
    habit_name = "Sample Habit", 
    target = 45, 
    progress = 27, 
    description = "",
    status: initialCycle = "Daily",
}) => {
    // used for page navigation
    const router = useRouter();

    const isMobile = useMediaQuery({ query: '(max-width: 600px)' });
    const [status, setStatus] = useState(initialCycle || "Daily");

    const [currentProgressValue, setCurrentProgressValue] = useState(progress);
    const currentProgress = target === 0 
    ? 0 
    : Math.min(100, Math.round((progress / target) * 100));

    const handleIncrement = () => {
        if (currentProgressValue < target) {
            setCurrentProgressValue(currentProgressValue + 1);
        }
    };

    const handleDecrement = () => {
        if (currentProgressValue > 0) {
            setCurrentProgressValue(currentProgressValue - 1);
        }
    };

    const handleReset = () => {
        setCurrentProgressValue(0);
    };

    const options = [
        { value: "Daily", label: "Daily", color:"#b7d7a8" },
        { value: "Weekly", label: "Weekly", color:"#ffbc78" },
        { value: "Monthly", label: "Monthly", color:"#e5c7ff" },
    ];

    // redirect for edit-habit page when click pen icon
    const handleEdit = () => {
        if (!documentId) {
            console.warn("No documentId provided for this habit.");
            return;
        }
        router.push(`/habits/edit-habit?documentId=${documentId}`);
    }

    const handleDelete = async () => {
        if (!documentId) return;

        try {
            const token = localStorage.getItem("jwt"); 
            const userDocumentId = localStorage.getItem("userDocumentId"); 

            const res = await fetch("/api/habits", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ documentId, userDocumentId }),
            });

            const data = await res.json();
            if (!res.ok) {
                console.error("Failed to delete habit:", data);
                alert("Error deleting task: " + data.error);
                return;
            }

            alert("Habit deleted successfully!");
            router.reload(); 
        } catch (err) {
            console.error("Error deleting habitxx:", err);
            alert("Error deleting task");
        }
    };

    return (
        <div className="list-entry">
            <ul className="list_entry_ul">
                {/* Habit Title */}
                <li className="list-item">
                    <div className="title-wrapper">
                        {habit_name}
                        {isMobile && (
                            <div className="button-container">
                                <FontAwesomeIcon icon={faPen} onClick={handleEdit} style={{cursor: "pointer", color: "#007bff"}} />
                                <FontAwesomeIcon icon={faTrash} onClick={handleDelete} style={{cursor: "pointer", color: "#dc3545"}} />
                            </div>
                        ) }     
                    </div>
                </li>
                
                {/* Target */}
                <li className="list-item">
                    <div className="target-container">
                        {isMobile && (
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
                                disabled
                                >
                                {options.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        )}
                        {target}
                    </div>
                </li>
                
                {/* Status Dropdown */}
                {!isMobile && (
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
                                disabled
                            >
                                {options.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </li>
                )}
                

                {/* Progress Controls */}
                {isMobile ? (
                    <li className="list-item">
                        <div className="progress-bar" style={{position: "relative", width: "100%", height: "10px", backgroundColor: "#d9d9d9", borderRadius: "5px"}}>
                            <div className="progress-fill" style={{width: `${currentProgressValue}%`, height: "100%", backgroundColor: "#302640", borderRadius: "5px"}}></div>
                            <span className="progress-text" style={{position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontSize: "10px", color: "#fff"}}>{currentProgressValue}%</span>
                        </div>
                    </li>
                ) : (
                <li className="list-item">
                    {currentProgressValue}
                    <FontAwesomeIcon 
                        icon={faPlus}
                        onClick={handleIncrement} 
                        style={{cursor: "pointer", color: "#28a745", marginLeft: "5px"}} 
                    />

                    <FontAwesomeIcon 
                        icon={faMinus} 
                        onClick={handleDecrement}
                        style={{cursor: "pointer", color: "#dc3545", marginLeft: "5px"}} 
                    />

                    <FontAwesomeIcon 
                        icon={faRotateLeft} 
                        onClick={handleReset}
                        style={{cursor: "pointer", color: "#007bff", marginLeft: "5px"}} 
                    />
                </li>

                )}

                {/* Description */}
                <li className="list-item">{description}</li>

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
                @media (max-width: 600px) {
                    .list-entry {
                        max-width: 260px;
                        margin: auto;
                        padding: 10px;
                        border: 1px solid #ccc;
                        border-radius: 5px;
                        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.25);
                    }
                    .list_entry_ul {
                        flex-direction: column;
                        align-items: flex-start;
                    }
                    .list_entry_ul li {
                        width: 100%;
                        margin-bottom: 10px;
                        display: flex;
                        justify-content: space-between;
                    }
                    .button-container{
                        display: flex;
                        gap: 10px;
                    }
                    .progress-bar{
                        width: 100%;
                    }
                    .target-container{
                        display: flex;
                        align-items: center;
                        gap: 10px;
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
                }
            `}</style>
        </div>
    );
};

HabitEntry.propTypes = {
    documentId: PropTypes.string,
    habit_name: PropTypes.string,
    target: PropTypes.number,
    progress: PropTypes.number,
    description: PropTypes.string,
    status: PropTypes.string,
};

export default HabitEntry;