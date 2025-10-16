import React, { useState } from "react";
import MainNavbar from "@/components/MainNavbar";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSort, faFilter, faPlus, faTrash, faPen, faSearch } from "@fortawesome/free-solid-svg-icons";




const TaskManager = ({ children }) => {
  const [status, setStatus] = useState("notStarted");

  const getBgColor = () => {
    switch (status) {
    case "notStarted":
        return "#989797";
    case "Ongoing":
        return "#AC6C13";
    case "complete":
        return "#00A83B";
    default:
        return "#989797";
    }
  };


  return (
    <>
      <div className="empty-page-layout">
        <div className="navbar-placeholder">
          <MainNavbar />
        </div>

        <div className="content">
          <div className="topButtons">
            <div className="toggleBtn">
              <input type="checkbox" id="check" />
              <label htmlFor="check" className="button"></label>
              <span id="tglHabits">Habits</span>
            </div>

            <div className="searchBar">
              <FontAwesomeIcon icon={faSearch} style={{color: "#A9A9A9", marginRight: "8px"}}/>
              <input type="text" id="searchBar" placeholder="&nbsp;&nbsp;&nbsp;&nbsp;Search here..." />
            </div>
                    
            <div className="topBtns">
                <button className="sortFilterCreate"><a  href="#"><FontAwesomeIcon icon={faSort} />&nbsp;Sort</a></button>
                <button className="sortFilterCreate"><a href="#"><FontAwesomeIcon icon={faFilter} />&nbsp;Filter</a></button>
                <button className="sortFilterCreate"><a href="#"><FontAwesomeIcon icon={faPlus} />&nbsp;Create</a></button>
            </div>
          </div>

          <div className="content-wrapper">
            <div className="content-placeholder"> {children}
              <div className="tbl">
                <table>
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Status</th>
                      <th>Deadline</th>
                      <th>Description</th>
                      <th>Notes</th>
                      <th>Edit/Delete</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>Prepare Presentation</td>
                      <td>
                        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ backgroundColor: getBgColor(), color: "#FFFFFF"}}>
                          <option value="notStarted" key="notStarted" className="notStarted">Not Started</option>
                          <option value="Ongoing" key="Ongoing" id="ongoing">Ongoing</option>
                          <option value="complete" key="complete" className="complete">Complete</option>
                        </select>
                      </td>
                      <td>Oct 19, 2025</td>
                      <td>Prepare slides for upcoming project.</td>
                      <td>Use the previous PPT design.</td>
                      <td>
                        <FontAwesomeIcon icon={faPen} style={{cursor: "pointer", color: "#007BFF" }} />
                        <FontAwesomeIcon icon={faTrash} style={{cursor: "pointer", color: "#DC3545" }} />
                      </td>
                    </tr>

                    <tr>
                      <td>Read Book</td>
                        <td>
                          <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ backgroundColor: getBgColor(), color: "#FFFFFF" }}>
                            <option value="notStarted" key="notStarted" className="notStarted">Not Started</option>
                            <option value="Ongoing" key="Ongoing" id="ongoing">Ongoing</option>
                            <option value="complete" key="complete" className="complete">Complete</option>
                          </select>
                        </td>
                        <td>Oct 25, 2025</td>
                        <td>Read “Atomic Habits” by James Clear.</td>
                        <td>Collect the book from the school library.</td>
                        <td>
                          <FontAwesomeIcon icon={faPen} style={{cursor: "pointer", color: "#007BFF" }} />
                          <FontAwesomeIcon icon={faTrash} style={{cursor: "pointer", color: "#DC3545" }} />
                        </td>
                    </tr>

                    <tr>
                      <td>Organize Desk</td>
                      <td>
                        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ backgroundColor: getBgColor(), color: "#FFFFFF" }}>
                          <option value="notStarted" key="notStarted" className="notStarted">Not Started</option>
                          <option value="Ongoing" key="Ongoing" id="ongoing">Ongoing</option>
                          <option value="complete" key="complete" className="complete">Complete</option>
                        </select>
                      </td>
                      <td>Oct 27, 2025</td>
                      <td>Clean and arrange your workspace for better focus.</td>
                      <td>Sort documents into folders and wipe the surface.</td>
                      <td>
                        <FontAwesomeIcon icon={faPen} style={{cursor: "pointer", color: "#007BFF" }} />
                        <FontAwesomeIcon icon={faTrash} style={{cursor: "pointer", color: "#DC3545" }} />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div>
            <button className="pageButton">
              <a href="#">&lt;</a>
              <a href="#">&nbsp;&nbsp;&nbsp;&nbsp;Page&nbsp;&nbsp;&nbsp;&nbsp;</a>
              <a href="#">&gt;</a>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .empty-page-layout {
          display: flex;
          flex-direction: row;
          height: 100vh;
          background-color: #ededed;
        }

        .navbar-placeholder {
          flex: 0 0 auto;
        }

        .content-wrapper{
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: auto;
          height: 90%
        }

        .content-placeholder {
          background-color: white;
          border-radius: 8px;
          padding: .5rem 2rem;
          width: 95%;
          max-width: 1600px;
          height: 95%;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          display: flex;
          justify-content: center;
          text-align: center;
        }

        .content{
          padding-left:0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          overflow: auto;
        }

        .topButtons{
          display: flex;
          margin-top: 1em;
          background-color: #EDEDED;
          max-width: 1600px;
          width: 95%;
          border-radius: 8px;
          justify-content: center;
        }
        
        .toggleBtn{
          margin-right: auto;
          border-radius: 10px;
          display: flex;
          background-color: #fff;
          align-items: center;
          justify-content: center; 
          padding: .02em .4em;
        }

        .button{
          background-color: #d2d2d2;
          width: 2em;
          height: 1em;
          border-radius: 20px;
          cursor: pointer;
          position: relative;
          transition: 0.2s;
          margin-right: .5em;
        }

        .button::before{
          position: absolute;
          content: '';
          background-color: #fff;
          width: .9em;
          height: .9em;
          border-radius: 100px;
          margin: .05em;
          transition: 0.2s;
        }

        input:checked + .button{
          background-color: #2B7FFF;
        }

        input:checked + .button::before{
          transform: translateX(1em);
        }

        .searchBar{
          background-color: white;
          position: absolute;
          border-radius: 25px;
          padding: 0 1em;
          justify-content: center;
          align-items: center;
        }

        #searchBar{
          background-color: white;
          border: none;
        }

        .topBtns{
          background-color: white;
          background-color: #EDEDED;
        }

        .sortFilterCreate{
          border: none;
          border-radius: 10px;
          margin-left: 1em;
          padding: .3em 1em;
          background-color: #2B7FFF;
            
        }

        .pageButton{
          border: none;
          border-radius: 10px;
          padding: .2em 1em;
          margin-bottom: 1em;
          background-color: #2B7FFF;
        }

        #check{
          display: none;
        }

        table{
          text-align: left;
        }

        table thead tr th, table tbody tr td{
          padding: 1em;
        }

        table thead tr th{
          font-size: 12px;
          color: #6D6D6D;
        }

        table tbody tr td{
          font-size: 14px;
        }
      `}</style>
    </>
  );
};

export default TaskManager;