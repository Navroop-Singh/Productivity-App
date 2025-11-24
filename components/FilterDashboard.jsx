import React, { useState } from "react";
import BasicPopup from "./BasicPopup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFloppyDisk, faCircleXmark } from "@fortawesome/free-solid-svg-icons";

const FilterDashboard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(null);

  const filterOptions = [
    { value: "month", label: "Month" },
    { value: "year", label: "Year" },
    { value: "5years", label: "5 Years" },
    { value: "10years", label: "10 Years" },
  ];

  const handleSave = () => {
    if (selectedFilter) {
      console.log("Selected filter:", selectedFilter);
      setIsOpen(false);
    }
  };

  const footerContent = (
    <div className="footer-buttons">
      <button
        className="save-btn"
        disabled={!selectedFilter}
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
          opacity: ${selectedFilter ? "1" : "0.5"};
          cursor: ${selectedFilter ? "pointer" : "not-allowed"};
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
      <button className="filter-btn" onClick={() => setIsOpen(true)}>Filter </button>

      <BasicPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Filter"
        textAlign="left"
        footer={footerContent}
      >
        <div className="filter-section">
          <ul className="filter-list">
            {filterOptions.map((option) => (
              <li
                key={option.value}
                onClick={() => setSelectedFilter(option.value)}
                className={`filter-option ${
                  selectedFilter === option.value ? "selected" : ""
                }`}
              >
                <span className="radio-circle" />
                <span className="label-text">{option.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <style jsx>{`

          .filter-btn {
            background-color: #2b7fff;
            color: #ffffff;
            padding: 10px 20px;
            border: none;
            border-radius: 10px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .filter-section {
            padding: 10px 0;
            color: #000000;
          }

          .filter-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 20px;
          }

          .filter-option {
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

          .filter-option.selected .radio-circle {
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

export default FilterDashboard;
