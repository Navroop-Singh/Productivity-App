import React, { useState } from "react";
import { useRouter } from "next/router";

const CreateEditTHabit= ({
    documentId = null,
    title="Create Habit",
    habit_name="", 
    target="",
    description="", 
    current_cycle="Daily", 
    progress="0"}) => {

    const [cycle, setCycle] = useState(current_cycle);
    const [progressValue, setProgress] = useState(progress);
    const [habitName, setHabitName] = useState(habit_name);
    const [habitTarget, setHabitTarget] = useState(target);
    const [habitDescription, setHabitDescription] = useState(description);
    const [loading, setLoading] = useState(false);
    
    const router = useRouter();
    
    const options = [
        { value: "Daily", label: "Daily", color:"#91eb2bff" },
        { value: "Weekly", label: "Weekly", color:"#e7cb2eff" },
        { value: "Monthly", label: "Monthly", color:"#b3b4ffff" },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();

        const method = documentId ? "PUT" : "POST";

        const res = await fetch("/api/habits", {
            method,
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify({
                documentId,
                habit_name: habitName,
                habit_target: habitTarget,
                habit_cycle: cycle,
                habit_progress: progressValue,
                habit_description: habitDescription,
            }),
        });

        const data = await res.json();

        if (res.ok) {
            console.log(`Habit ${documentId ? "updated" : "created"}:`, data);

            if (documentId) {
                router.push("/habits");
            } else {
                setHabitName("");
                setHabitTarget("");
                setHabitDescription("");
                setCycle("Daily");
                setProgress("0");
            }
        } 
        else {
            console.error(`Error ${documentId ? "updating" : "creating"} habit:`, data);
        }
    };


    return (
        <div className="create-habit-container">
            <div className="title">{title}</div>
            <div className="create-habit-form">
                {/* Habit creation form elements will go here */}
                <form className="create-habit-form" onSubmit={handleSubmit}>
                    <div className="content-wrapper">
                        <div className="left-content-wrapper">
                            {/* habit Name */}
                            <div className="input-field-title">Habit Name</div>
                            <textarea 
                                type="text" 
                                placeholder="Enter habit name" 
                                className="input-field" 
                                value={habitName}
                                onChange={(e) => setHabitName(e.target.value)} 
                            />

                            {/* Description */}
                            <div className="input-field-title">Description</div>
                            <textarea 
                                placeholder="Enter habit description" 
                                className="input-field" 
                                value={habitDescription}
                                onChange={(e) => setHabitDescription(e.target.value)}    
                            />

                            {/* Notes */}
                            <div className="input-field-notes">Target</div>
                            <textarea 
                                placeholder="Target for habit"
                                className="input-field" 
                                value={habitTarget}
                                onChange={(e) => setHabitTarget(e.target.value)}
                            />

                            <div className="status-progress-wrapper">
                                {/* Status Dropdown */}
                                <div className="dropdown-container">
                                    <div className="input-field-title">Habit Cycle</div>
                                    <div
                                        className="custom-dropdown"
                                        style={{
                                            backgroundColor: options.find(option => option.value === cycle).color,
                                            borderRadius: "5px",
                                            color: "white",
                                            padding: "2px 5px",
                                            fontSize: "12px",
                                            textAlign: "center",
                                            cursor: "pointer",
                                        }}
                                        >
                                        <select
                                            value={cycle}
                                            onChange={(e) => setCycle(e.target.value)}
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

                                {/* Progress */}
                                <div className="progress-container">
                                    <div className="create-habit-progress">Progress:</div>
                                    <input type="number" className="input-field" 
                                    placeholder="Enter Progress Number"
                                    min={0}
                                    step={1}
                                    value={progressValue}
                                    onChange={(e) => setProgress(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="right-content-wrapper">
                            {/* Attach Images */}
                            <div className="create-habit-images">Attach Images (Optional)</div>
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
                        <button type="submit" className="create-habit-button">
                            {documentId ? "Save Changes" : "Create Habit"}
                        </button>
                        <button 
                            type="button" 
                            onClick={() => router.push("/habits")} 
                            className="cancel-habit-button">
                            Cancel
                        </button>
                    </div>
                </form>

            </div>
            <style jsx>{`
                .create-habit-container {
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
                .create-habit-form {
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

                .status-container, .progress-container {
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

                .input-field-title, .input-field-notes, .create-habit-progress, .create-habit-images {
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
                .create-habit-button {
                    background-color: #4CAF50;
                    color: white;
                    padding: 10px;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 16px;
                    margin-top: 15px;
                }
                .create-habit-button:hover {
                    background-color: #45a049;
                }
                .cancel-habit-button {
                    background-color: #f44336;
                    color: white;
                    padding: 10px;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 16px;
                    margin-top: 10px;
                }
                .cancel-habit-button:hover {
                    background-color: #da190b;
                }
                .status-progress-wrapper {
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

                    .status-progress-wrapper {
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

export default CreateEditTHabit;

