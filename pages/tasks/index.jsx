import React, { useState } from "react";
import MainNavbar from "../../components/MainNavbar";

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

  @media (max-width: 768px) {
  /* Layout adjustments */
  .empty-page-layout {
    flex-direction: column;
    height: auto;
    width: 100%;
  }

  .navbar-placeholder {
    display: none; /* Hide desktop navbar */
  }

  .mobile-navbar {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding: 1rem;
    background-color: #fff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    width: 100%;
  }

  .content {
    width: 100%;
    padding: 0;
    margin: 0;
    justify-content: flex-start;
    align-items: stretch;
    min-width: auto;
  }

  /* Top section: toggle, search, buttons in one row */
  .topButtons {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: 0.5rem;
    background-color: #fff;
    border-radius: 8px;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }

  .toggleBtn {
    display: flex;
    align-items: center;
    background-color: #fff;
    padding: 0.3rem 0.5rem;
    border-radius: 8px;
    flex: 1;
    min-width: 80px;
  }

  .searchBar {
    display: flex;
    align-items: center;
    background-color: #fff;
    border-radius: 25px;
    padding: 0 0.8rem;
    flex: 2;
    min-width: 120px;
  }

  #searchBar {
    width: 100%;
    border: none;
    font-size: 14px;
    padding: 0.3rem;
  }

  .topBtns {
    display: flex;
    justify-content: flex-end;
    flex: 2;
    gap: 0.3rem;
  }

  /* Buttons: icons only on mobile */
  .sortFilterCreate {
    flex: 0 0 auto;
    padding: 0.4rem;
    font-size: 16px; /* Slightly bigger for icon visibility */
    border-radius: 6px;
    background-color: #2B7FFF;
    color: #fff;
    text-align: center;
  }

  .sortFilterCreate a {
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 18px;
  }

  .sortFilterCreate a span {
    display: none; /* Hide text labels */
  }

  /* Content wrapper adjustments */
  .content-wrapper {
    width: 100%;
    padding: 0;
    margin: 0;
    justify-content: flex-start;
    align-items: stretch;
  }

  .content-placeholder {
    width: 100%;
    margin: 0;
    padding: 1rem;
    border-radius: 0;
    box-shadow: none;
    display: block;
    text-align: left;
  }

  /* Table becomes card layout */
  .tbl table,
  .tbl thead {
    display: none; /* Hide table header */
  }

  .tbl tbody tr {
    display: block;
    background-color: #fff;
    margin-bottom: 1rem;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .tbl tbody td {
    display: block;
    text-align: left;
    padding: 0.3rem 0;
    font-size: 14px;
  }

  .tbl tbody td select {
    width: auto;
    padding: 0.3rem;
    font-size: 14px;
    border-radius: 4px;
  }

  .editDelete {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    margin-top: 0.5rem;
  }

  /* Pagination button */
  .pageButton {
    width: 90%;
    margin: 1rem auto;
    display: flex;
    justify-content: center;
    font-size: 14px;
  }
}  
     
      `}</style>
    </>
  );
};

export default TaskManager;