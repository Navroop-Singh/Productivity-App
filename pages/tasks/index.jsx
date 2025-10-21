import React, { useState } from "react";
import MainNavbar from "@/components/MainNavbar";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faSort, faFilter, faPlus, faTrash, faPen, faSearch } from "@fortawesome/free-solid-svg-icons";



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

          <div className="mobile-navbar">
              <FontAwesomeIcon icon={faBars} />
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
                      <th className="taskDescriptionNotes">Task</th>
                      <th>Status</th>
                      <th>Deadline</th>
                      <th className="taskDescriptionNotes">Description</th>
                      <th className="taskDescriptionNotes">Notes</th>
                      <th className="editDelete">Edit/Delete</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td></td>
                      <td>
                        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ backgroundColor: getBgColor(), color: "#FFFFFF"}}>
                          <option value="notStarted" key="notStarted" className="notStarted">Not Started</option>
                          <option value="Ongoing" key="Ongoing" id="ongoing">Ongoing</option>
                          <option value="complete" key="complete" className="complete">Complete</option>
                        </select>
                      </td>
                      <td></td>
                      <td></td>
                      <td></td>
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

        .mobile-navbar{
          display: none;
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
          width: 100%;
        }
      
        .content-placeholder {
          background-color: white;
          border-radius: 8px;
          padding: .5rem 2rem;
          margin: 1em;
          width: 95%;
          height: 95%;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          display: flex;
          justify-content: center;
          text-align: center;
        }
      
        .content{
          flex: 1;
          padding-left:0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          overflow: auto;
          min-width: 800px;
        }
      
        .topButtons{
          display: flex;
          flex-flow: wrap;
          margin-top: 1em;
          background-color: #EDEDED;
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
      
        .tbl {
          width: 100%;
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th, td {
          padding: 1em;
          text-align: left;
          min-width: 120px;
        }

        thead th {
          font-size: 12px;
          color: #6D6D6D;
        }

        tbody td {
          font-size: 14px;
        }

        .taskDescriptionNotes{
          width: 20%;
        }

        .editDelete{
          width: 7%;
        }


        /* --- Mobile Version Styling --- */
        @media (max-width: 768px) {
          /* Hide desktop navbar */
          .navbar-placeholder {
            display: none;
          }

          /* Show hamburger icon */
          .mobile-navbar {
            width: 100%;
            background-color: #ffffff;
            padding: 0.6rem 1rem;
            display: flex;
            justify-content: flex-end;
            align-items: center;
            position: sticky;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }

          .hamburger {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #2B7FFF;
          }

          /* Hidden by default */
          .mobile-menu {
            display: none;
            flex-direction: column;
            position: absolute;
            top: 3.5rem;
            right: 1rem;
            width: 70%;
            background-color: #fff;
            border-radius: 8px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
            padding: 1rem;
          }

          /* Show when active */
          .mobile-menu.active {
            display: flex;
            animation: slideDown 0.3s ease-in-out forwards;
          }

          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        


          .empty-page-layout {
            flex-direction: column;
            height: auto;
          }

          .navbar-placeholder {
            width: 100%;
          }

          .content {
            min-width: 100%;
            padding: 0.5rem;
            align-items: center;
          }

          .topButtons {
            flex-direction: column;
            align-items: center;
            width: 100%;
            background-color: transparent;
            margin-bottom: 1rem;
          }

          .toggleBtn {
            margin: 0.5em 0;
            background-color: transparent;
            padding: 0;
          }

          .searchBar {
            position: relative;
            display: flex;
            width: 90%;
            margin: 0.5em 0;
            padding: 0.4em 0.8em;
            background-color: white;
            border-radius: 25px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
          }

          #searchBar {
            width: 100%;
            font-size: 14px;
            padding: 0.2em;
          }

          .topBtns {
            display: flex;
            justify-content: center;
            gap: 0.5em;
            background-color: transparent;
            margin-bottom: 1em;
          }

          .sortFilterCreate {
            padding: 0.3em 0.8em;
            font-size: 14px;
            background-color: #2B7FFF;
            color: white;
          }

          .content-wrapper {
            width: 100%;
            justify-content: center;
            padding-bottom: 2em;
          }

          .content-placeholder {
            flex-direction: column;
            background-color: #EDEDED;
            box-shadow: none;
            width: 100%;
            height: auto;
            padding: 0;
          }

          /* Replace table layout with card style */
          .tbl table,
          .tbl thead {
            display: none;
          }

          .tbl tbody {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            width: 100%;
            align-items: center;
          }

          .tbl tr {
            display: flex;
            flex-direction: column;
            background: #fff;
            border-radius: 10px;
            padding: 1rem;
            width: 90%;
            box-shadow: 0 3px 5px rgba(0, 0, 0, 0.1);
          }

          .tbl td {
            text-align: left;
            padding: 0.3em 0;
          }

          .tbl td:first-child {
            font-weight: bold;
            font-size: 16px;
          }

          .tbl td:nth-child(2) select {
            border: none;
            border-radius: 6px;
            padding: 0.3em 0.6em;
            color: #fff;
            font-weight: 600;
          }

          .tbl td:nth-child(6) {
            display: flex;
            justify-content: flex-end;
            gap: 0.6em;
          }

          .pageButton {
            background-color: #2B7FFF;
            color: white;
            margin-bottom: 2rem;
          }
        }
     
      `}</style>
    </>
  );
};

export default TaskManager;