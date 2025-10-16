import React from "react";
import { useState } from "react";
import BasicPopup from "./BasicPopup";

const Status_Popup = () => {
    const [isOpen, setIsOpen] = useState(false);

    const footerContent = (
        <div className="footer-buttons">
            <button className="apply-button" onClick={() => setIsOpen(false)}>Apply</button>
            <button className="cancel-button" onClick={() => setIsOpen(false)}>Cancel</button>

            <style jsx>{`
                .footer-buttons {
                    display: flex;
                    justify-content: center;
                    gap: 4rem;
                }
                .apply-button, .cancel-button {
                    padding: 0.5rem 1rem;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 0.95rem;
                }
                .apply-button {
                    background-color: #007bff;
                    color: white;
                }
                .cancel-button {
                    background-color: transparent;
                    border: 1px solid #aaa;
                    color: #444;
                }
                .apply-button:hover { background-color: #0056b3; }
                .cancel-button:hover { background-color: #f2f2f2; }
            `}</style>

        </div>
    );

    return (
        <div>
            <button onClick={() => setIsOpen(true)}>Change Status</button>
            <BasicPopup
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Change Status"
                titleAlign="center"
                footer={footerContent}
                >
                <div className="status-options">
                    <div className="option">
                        <input type="radio" id="not-started" name="status" value="Not Started" />
                        <label htmlFor="not-started">Not Started</label>
                    </div>
                    <div className="option">
                        <input type="radio" id="in-progress" name="status" value="In Progress" />
                        <label htmlFor="in-progress">In Progress</label>
                    </div>
                    <div className="option">
                        <input type="radio" id="completed" name="status" value="Completed" />
                        <label htmlFor="completed">Completed</label>
                    </div>
                </div>

                <style jsx>{`
                    .status-options {
                        display: flex;
                        flex-direction: column;
                        gap: 1rem;
                        margin-top: 1rem;
                    }
                    .option {
                        display: flex;
                        align-items: center;
                        gap: 0.5rem;
                    }
                    .option input {
                        width: 16px;
                        height: 16px;
                        cursor: pointer;
                    }
                    .option label {
                        font-size: 1rem;
                        cursor: pointer;
                    }
                `}</style>
            </BasicPopup>
        </div>
    );
}
    
export default Status_Popup;
