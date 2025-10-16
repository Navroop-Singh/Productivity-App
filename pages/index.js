import React, { useState } from "react";
import BasicPopup from "@/components/BasicPopup";

export default function Home() {
  // you can import your components here
  const [isOpen, setIsOpen] = useState(false);

  const footerContent = (
    <div className="popup-buttons">
      <button className="apply">Apply</button>
      <button className="cancel">
        Cancel
      </button>

      <style jsx>{`
        .popup-buttons {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
        }

        .apply,
        .cancel {
          padding: 0.5rem 1rem;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-size: 0.95rem;
        }

        .apply {
          background-color: #007bff;
          color: #fff;
        }

        .cancel {
          background-color: transparent;
          border: 1px solid #aaa;
          color: #444;
        }

        .apply:hover {
          background-color: #0056b3;
        }

        .cancel:hover {
          background-color: #f2f2f2;
        }
      `}</style>
    </div>
  );

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Show modal</button>
      <BasicPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Sort"
        textAlign="left"
        footer={footerContent}
      >
        <label>Sort by:</label>
        <p>Option 1</p>
        <p>Option 1</p>
        <p>Option 1</p>
        <p>Option 1</p>

      </BasicPopup>


    </div>
    
  );



}
