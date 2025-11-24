import React from "react";

function TimeInput({ value, onChange }) {
    
    const handleChange = (e) => {
        let timeString = e.target.value.replace(/[^0-9:]/g, '');

        const timeParts = timeString.split(':');

        let hh = timeParts[0] || '00';
        let mm = timeParts[1] || '00';
        let ss = timeParts[2] || '00';

        if (hh.length > 2) hh = hh.slice(0, 2);
        if (mm.length > 2) mm = mm.slice(0, 2);
        if (ss.length > 2) ss = ss.slice(0, 2);

        if (+hh > 23) hh = '23';
        if (+mm > 59) mm = '59';
        if (+ss > 59) ss = '59';

        const formattedTime = [hh, mm, ss].filter(Boolean).join(':');
        onChange(formattedTime);
    };
    
    
    return (
        <div>
            <input
                className="hhmmss-input"
                placeholder="HH:MM:SS"
                value={value}
                onChange={handleChange}
            />

            <style jsx>{`
                .hhmmss-input {
                    width: 150px;
                    padding: 8px;
                    font-size: 16px;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    text-align: center;
                    outline: none;
                }
                .hhmmss-input:focus {
                    border-color: #0070f3;
                    box-shadow: 0 0 5px rgba(0, 112, 243, 0.5);
                }
            `}</style>
        </div>
    );
}
export default TimeInput;