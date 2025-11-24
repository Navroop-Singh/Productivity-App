import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const TimerButton = ({ onClick, icon }) => {
    return (
        <div>

            <button className="pause-button" onClick={onClick}>
                <FontAwesomeIcon icon={icon} size="3x" />
            </button>
            <style jsx>{`
                .pause-button {
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: #8569b5;
                }
                .pause-button:hover {
                    color: #6b4fb3;
                }
            `}</style>
        </div>
    );
}

export default TimerButton;