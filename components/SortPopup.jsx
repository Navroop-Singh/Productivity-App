import React, { useState } from "react";
import BasicPopup from "./BasicPopup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareCheck, faCircleXmark, faSort } from "@fortawesome/free-solid-svg-icons";

const SortPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState(null);

  const sortOptions = [
    { value: "name", label: "By name (A–Z)" },
    { value: "deadline", label: "By deadline (soonest first)" },
    { value: "dateAdded", label: "Date Added" },
  ];

  const handleApply = () => {
    if (selectedSort) {
      console.log("Applied sort:", selectedSort);
      setIsOpen(false);
    }
  };

  const footerContent = (
    <div className="footer-buttons">
      <button
        className="apply-btn"
        disabled={!selectedSort}
        onClick={handleApply}
      >
        <FontAwesomeIcon icon={faSquareCheck} className="icon" />
        Apply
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

        .apply-btn,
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

        .apply-btn {
          background-color: #2b7fff;
          opacity: ${selectedSort ? "1" : "0.5"};
          cursor: ${selectedSort ? "pointer" : "not-allowed"};
        }

        .cancel-btn {
          background-color: #6d6d6d;
        }

        .apply-btn:hover,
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
    <div className="sort-button">
      
      <button className="sort-button-inner" onClick={() => setIsOpen(true)}>
        <FontAwesomeIcon icon={faSort} style={{ marginRight: "8px" }} />
         Sort Popup
      </button>

      <BasicPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Sort"
        textAlign="left"
        footer={footerContent}
      >
        <div className="sort-section">
          <ul className="sort-list">
            {sortOptions.map((option) => (
              <li
                key={option.value}
                onClick={() => setSelectedSort(option.value)}
                className={`sort-option ${
                  selectedSort === option.value ? "selected" : ""
                }`}
              >
                <span className="radio-circle" />
                <span className="label-text">{option.label}</span>
              </li>
            ))}
          </ul>
        </div>
        </BasicPopup>
        <style jsx>{`
          .sort-button {
            border: none;
            border-radius: 10px;
            margin-left: 1em;
            padding: 0.3em 1em;
            background-color: #2b7fff;
            color: white;
            font-size: 1em;
            cursor: pointer;
            transition: background-color 0.2s ease;
            appearance: none;
          }
          .sort-button:hover {
            background-color: #1a5edb;
          }
          .sort-button-inner{
            background: none;
            border: none;
            color: white;
          }
          .sort-section {
            padding: 10px 0;
            color: #000000;
          }

          .sort-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 20px;
          }

          .sort-option {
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

          .sort-option.selected .radio-circle {
            background-color: #000000;
          }

          .label-text {
            font-family: "Roboto", sans-serif;
            font-size: 16px;
            color: #000000;
            font-weight: 400;
          }
        `}</style>
    </div>
  );
};

export default SortPopup;
