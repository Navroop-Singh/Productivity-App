import React, { useState } from "react";
import BasicPopup from "./BasicPopup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFloppyDisk, faCircleXmark } from "@fortawesome/free-solid-svg-icons";

const HabitPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState(null);

  const habitOptions = [
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
  ];

  const handleSave = () => {
    if (selectedHabit) {
      console.log("Selected habit cycle:", selectedHabit);
      setIsOpen(false);
    }
  };

  const footerContent = (
    <div className="footer-buttons">
      <button
        className="save-btn"
        disabled={!selectedHabit}
        onClick={handleSave}
      >
        <FontAwesomeIcon icon={faFloppyDisk} className="icon" />
        Save
      </button>

      <button className="cancel-btn" onClick={() => setIsOpen(false)}>
        <FontAwesomeIcon icon={faCircleXmark} className="icon" />
        Cancel
      </button>

      <style jsx>{`
        .footer-buttons {
          display: flex;
          justify-content: center;
          gap: 4rem;
        }

        .save-btn,
        .cancel-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          border: none;
          border-radius: 10px;
          padding: 10px 20px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .save-btn {
          background-color: #2b7fff;
          opacity: ${selectedHabit ? "1" : "0.5"};
          cursor: ${selectedHabit ? "pointer" : "not-allowed"};
        }

        .cancel-btn {
          background-color: #6d6d6d;
        }

        .save-btn:hover,
        .cancel-btn:hover {
          opacity: 0.9;
          transform: scale(1.02);
        }

        :global(.icon) {
          margin-right: 12px;
          color: #ffffff;
          font-size: 1.2rem;
        }
      `}</style>
    </div>
  );

  return (
    <div>
      <button onClick={() => setIsOpen(true)}> Habit Cycle Popup</button>

      <BasicPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Habit Cycle"
        textAlign="left"
        footer={footerContent}
      >
        <div className="habit-section">
          <ul className="habit-list">
            {habitOptions.map((option) => (
              <li
                key={option.value}
                onClick={() => setSelectedHabit(option.value)}
                className={`habit-option ${
                  selectedHabit === option.value ? "selected" : ""
                }`}
              >
                <span className="radio-circle" />
                <span className="label-text">{option.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <style jsx>{`
          .habit-section {
            padding: 10px 0;
            color: #000000;
          }

          .habit-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 20px;
          }

          .habit-option {
            display: flex;
            align-items: center;
            cursor: pointer;
          }

          .radio-circle {
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background-color: #d8d8d8;
            margin-right: 10px;
            transition: background-color 0.2s ease;
          }

          .habit-option.selected .radio-circle {
            background-color: #000000;
          }

          .label-text {
            font-family: "Roboto", sans-serif;
            font-size: 16px;
            color: #000000;
            font-weight: 400;
          }
        `}</style>
      </BasicPopup>
    </div>
  );
};

export default HabitPopup;
