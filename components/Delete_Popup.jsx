import React from "react";
import { useState } from "react";
import BasicPopup from "./BasicPopup";

const Delete_Popup = () => {
    const [isOpen, setIsOpen] = useState(false);

    const footerContent = (
        <div className="footer-buttons">
            <button className="delete-button" onClick={() => setIsOpen(false)}>Delete</button>
            <button className="cancel-button" onClick={() => setIsOpen(false)}>Cancel</button>

            <style jsx>{`
                .footer-buttons {
                    display: flex;
                    justify-content: center;
                    gap: 4rem;
                }
                .delete-button, .cancel-button {
                    padding: 0.5rem 1rem;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 0.95rem;
                }
                .delete-button {
                    background-color: #ff0303;
                    color: white;
                }
                .cancel-button {
                    background-color: transparent;
                    border: 1px solid #aaa;
                    color: #444;
                }
                .delete-button:hover { background-color: #b60000ff; }
                .cancel-button:hover { background-color: #f2f2f2; }
            `}</style>

        </div>
    );

    return (
        <div>
            <button onClick={() => setIsOpen(true)}>Delete</button>
            <BasicPopup
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Change Status"
                titleAlign="center"
                footer={footerContent}
                >
                <div className="body">
                    Are you sure you want to delete this item?
                </div>

                <style jsx>{`
                    .body {
                        font-size: 1rem;
                        text-align: center;
                    }
                `}</style>
            </BasicPopup>
        </div>
    );
}
    
export default Delete_Popup;
