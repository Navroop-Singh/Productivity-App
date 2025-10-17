import React, { useState } from "react";
import BasicPopup from "./BasicPopup";

const Task_Manager_Filter_Popup = () => {
  const [isOpen, setIsOpen] = useState(false);

  const footerContent = (
    <div className="footer-buttons">
      <button className="apply-btn" onClick={() => setIsOpen(false)}>Apply</button>
      <button className="cancel-btn" onClick={() => setIsOpen(false)}>Cancel</button>

      <style jsx>{`
        .footer-buttons {
          display: flex;
          justify-content: center;
          gap: 2rem;
        }

        .apply-btn,
        .cancel-btn {
          background-color: #a197c5;
          color: white;
          border: none;
          border-radius: 30px;
          padding: 10px 30px;
          font-size: 18px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.2s ease;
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
    <div>

      <button onClick={() => setIsOpen(true)}>Open Filter Popup</button>

      <BasicPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Filter"
        textAlign="left"
        footer={footerContent}
      >
        <div className="filter-section">
          <h2 className="subtitle">Status</h2>
          <ul className="filter-list">
            <li><input type="checkbox" /> Not Started</li>
            <li><input type="checkbox" /> In Progress</li>
            <li><input type="checkbox" /> Stuck</li>
            <li><input type="checkbox" /> Completed</li>
          </ul>
        </div>

        <div className="filter-section">
          <h2 className="subtitle">Timeline</h2>
          <ul className="filter-list">
            <li><input type="checkbox" /> Today</li>
            <li><input type="checkbox" /> This Week</li>
            <li><input type="checkbox" /> This Month</li>
            <li><input type="checkbox" /> Overdue</li>
          </ul>
        </div>

        <style jsx>{`
          .filter-section {
            margin-bottom: 1.5rem;
          }

          .subtitle {
            font-size: 1.25rem;
            font-weight: bold;
            margin-bottom: 0.5rem;
            color: #292875;
          }

          .filter-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            font-size: 1rem;
          }

          .filter-list li {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #292875;
            font-family: 'Roboto Mono', monospace;
          }
        `}</style>
      </BasicPopup>
    </div>
  );
};

export default Task_Manager_Filter_Popup;
