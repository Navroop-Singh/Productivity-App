import React, { useState } from "react";
import BasicPopup from "./BasicPopup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareCheck, faCircleXmark, faFilter } from "@fortawesome/free-solid-svg-icons";

const Filter_Popup = () => {
  const [isOpen, setIsOpen] = useState(false);

  const footerContent = (
    <div className="footer-buttons">
      <button className="apply-btn" onClick={() => setIsOpen(false)}>
        <FontAwesomeIcon 
          icon={faSquareCheck} 
          style={{ marginRight: "8px", color:"#ffffff" }} 
        />
        Apply
      </button>

      <button className="cancel-btn" onClick={() => setIsOpen(false)}>
        <FontAwesomeIcon
        icon={faCircleXmark}
        style={{ marginRight: "8px", color:"#ffffff" }} 
        />
        Cancel
        </button>

      <style jsx>{`
        .footer-buttons {
          display: flex;
          justify-content: center;
          gap: 2rem;
        }

        .apply-btn,
        .cancel-btn {
          color: white;
          border: none;
          border-radius: 10px; 
          padding: 10px 25px;
          font-size: 18px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .apply-btn {
          background-color: #2B7FFF; 
        }

        .cancel-btn {
          background-color: #6D6D6D; 
        }

        .apply-btn:hover,
        .cancel-btn:hover {
          opacity: 0.9;
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );

  return (
    <div className="filter-button">
      <button className="filter-button-inner" onClick={() => setIsOpen(true)}>
        <FontAwesomeIcon icon={faFilter} style={{ marginRight: "8px" }} />
        Filter
      </button>

      <BasicPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Filter"
        textAlign="left"
        footer={footerContent}
      >
        <div className="filter-section">
          <h2 className="subtitle">Status</h2>
          <ul className="filter-list status-list">
            <li><input type="checkbox" /> Not Started</li>
            <li><input type="checkbox" /> In Progress</li>
            <li><input type="checkbox" /> Completed</li>
          </ul>
        </div>

        <div className="filter-section">
          <h2 className="subtitle">Timeline</h2>
          <ul className="filter-list timeline-list">
            <li><input type="checkbox" /> Today</li>
            <li><input type="checkbox" /> This Week</li>
            <li><input type="checkbox" /> This Month</li>
            <li><input type="checkbox" /> Overdue</li>
          </ul>
        </div>
      </BasicPopup>

        <style jsx>{`
          .filter-button{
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
          .filter-button:hover {
            background-color: #1a5edb;
          }
          .filter-button-inner{
            background: none;
            border: none;
            color: white;
          }
          .filter-section {
            margin-bottom: 1.8rem;
            color: #000000;
          }

          .subtitle {
            font-size: 1.25rem;
            font-weight: bold;
            color: #000000;
            margin-bottom: 1.5rem;
          }

          .filter-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            font-size: 1rem;
            color: #000000;
          }

          .status-list {
            gap: 1.2rem;
          }

          .timeline-list {
            gap: 1.2rem;
          }

          .filter-list li {
            display: flex;
            align-items: center;
            gap: 1.25rem;
            color: #000000;
          }

          input[type="checkbox"] {
            appearance: none;
            width: 18px;
            height: 18px;
            border: 2px solid #000000;
            border-radius: 4px;
            cursor: pointer;
            background-color: transparent;
            position: relative;
          }

          input[type="checkbox"]:checked {
            background-color: transparent;
          }

          input[type="checkbox"]:checked::after {
            content: '✔';
            position: absolute;
            top: -1px;
            left: 2px;
            color: #000000;
            font-size: 14px;
          }
        `}</style>
    </div>
  );
};

export default Filter_Popup;
