import React, { useState, useEffect } from "react";
import BasicPopup from "./BasicPopup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSquareCheck,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";

const ManageWidget = ({ widgets, setWidgets }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempWidgets, setTempWidgets] = useState({ ...widgets });

  useEffect(() => {
    if (isOpen) setTempWidgets({ ...widgets });
  }, [isOpen, widgets]);

  const toggleWidget = (key) => {
    setTempWidgets((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleApply = () => {
    setWidgets({ ...tempWidgets });
    setIsOpen(false);
  };

  const footerContent = (
    <div className="footer-buttons">
      <button className="apply-btn" onClick={handleApply}>
        <FontAwesomeIcon
          icon={faSquareCheck}
          style={{ marginRight: "8px", color: "#ffffff" }}
        />
        Apply
      </button>

      <button className="cancel-btn" onClick={() => setIsOpen(false)}>
        <FontAwesomeIcon
          icon={faCircleXmark}
          style={{ marginRight: "8px", color: "#ffffff" }}
        />
        Cancel
      </button>
    </div>
  );

  return (
    <div>
      <button onClick={() => setIsOpen(true)}> Manage </button>

      <BasicPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Manage Widgets"
        textAlign="left"
        footer={footerContent}
      >
        <ul className="widget-list">
          {Object.keys(tempWidgets).map((key) => (
            <li key={key}>
              <input
                type="checkbox"
                checked={tempWidgets[key]}
                onChange={() => toggleWidget(key)}
              />
              {key}
            </li>
          ))}
        </ul>

        <style jsx>{`
          .widget-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
            color: #000000;
            font-size: 1rem;
          }
          .widget-list li {
            display: flex;
            align-items: center;
            gap: 1rem;
            cursor: pointer;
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
            transition: all 0.2s ease;
          }
          input[type="checkbox"]:checked::after {
            content: "✔";
            position: absolute;
            top: -1px;
            left: 2px;
            color: #000000;
            font-size: 14px;
          }
          input[type="checkbox"]:hover {
            transform: scale(1.1);
          }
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
            background-color: #2b7fff;
          }
          .cancel-btn {
            background-color: #6d6d6d;
          }
          .apply-btn:hover,
          .cancel-btn:hover {
            opacity: 0.9;
            transform: scale(1.02);
          }
        `}</style>
      </BasicPopup>
    </div>
  );
};

export default ManageWidget;
