import React, {useState} from "react";
import Image from "next/image";
import deleteIcon from "../assets/delete.png";
import editIcon from "../assets/edit.png";
import addIcon from "../assets/add.png";
import minusIcon from "../assets/minus.png";
import resetIcon from "../assets/reset.png";


const HabitEntry = () => {
    const [status, setStatus] = useState("daily");

    const options = [
        { value: "daily", label: "Daily", color:"#91eb2bff" },
        { value: "Weekly", label: "Weekly", color:"#e7cb2eff" },
        { value: "Monthly", label: "Monthly", color:"#b3b4ffff" },
    ];
    return (
        <div className="list-entry">
            <ul className="list_entry_ul">
                <li className="list-item">Task Name</li>
                <li className="list-item">Target</li>
                <li className="list-item">
                    <div 
                        className="custom-dropdown"
                        style={{
                            backgroundColor: options.find(option => option.value === status).color,
                            borderRadius: "5px",
                            color: "white",
                            padding: "2px 5px",
                            fontSize: "12px",
                            textAlign: "center",
                            cursor: "pointer",
                        }}
                    >
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="status-dropdown"
                        >
                            {options.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                </li>
                <li className="list-item">
                    15
                    <Image src={addIcon} alt="Add" width={15} height={15} style={{cursor: "pointer"}} />
                    <Image src={minusIcon} alt="Minus" width={15} height={15} style={{cursor: "pointer"}} />
                    <Image src={resetIcon} alt="Reset" width={15} height={15} style={{cursor: "pointer"}} />
                </li>
                <li className="list-item">Description</li>
                <li className="list-item">Notes</li>
                <li className="list-item">
                    <Image src={editIcon} alt="Edit" width={20} height={20} style={{cursor: "pointer"}} />
                    <Image src={deleteIcon} alt="Delete" width={20} height={20} style={{cursor: "pointer"}} />
                </li>
            </ul>

            <style jsx>{`
                .list-entry {
                    width: 100%;
                    border-bottom: 1px solid #ccc;
                    padding: 10px 0;
                }
                .list_entry_ul {
                    list-style: none;
                    display: flex;
                    justify-content: space-between;
                    padding: 0;
                    margin: 0;
                }
                .list_entry_ul li {
                    flex: 1;
                    text-align: center;
                }
                .list-item {
                    padding: 0 10px;
                    font-family: roboto;
                    font-size: 12px;
                    display: flex;
                }
                .status-dropdown {
                    width: 100%;
                    border: none;
                    background: transparent;
                    color: black;
                    font-size: 12px;
                    cursor: pointer;
                }
                .status-dropdown:focus {
                    outline: none;
                }
            `}</style>
        </div>
    );
};

export default HabitEntry;