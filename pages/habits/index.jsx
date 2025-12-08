// habits/index.jsx
import React from "react";
import MainNavbar from "../../components/MainNavbar";
import Image from "next/image";
import logo from "../../assets/logo.png";
import dynamic from "next/dynamic";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faSort,
  faPlus,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import SortPopup from "../../components/SortPopup";

const HabitEntry = dynamic(() => import('../../components/HabitEntry'), {
  ssr: false,
});

// function used to fetch data from Strapi
export async function getServerSideProps() {
  const STRAPI_URL = process.env.STRAPI_URL;
  try {
    // Fetch from your deployed Strapi API
    const res = await fetch(`${STRAPI_URL}/api/habits?populate=*`);
    const json = await res.json();

    // access the array inside Strapi's response
    const data = Array.isArray(json.data) ? json.data : [];

    // map the Strapi structure our habit format
    const habits = data.map((habit) => ({
      documentId: habit.documentId,
      habitName: habit.habitName,
      habitTarget: habit.habitTarget,
      habitCycle: habit.habitCycle || "Daily",
      habitProgress: habit.habitProgress || 0,
      habitDescription: habit.habitDescription || "",
    }));

    return {
      props: { habits },
    };
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return { props: { habits: [] } };
  }
}

const Habits = () => {

  //Toggle Button State
  const router = useRouter();
  const [habits, setHabits] = useState([]);
  const [isHabits, setIsHabits] = useState(true);
  const [loading, setLoading] = useState(true);

  const handleToggle = () => {
    const nextState = !isHabits;
    setIsHabits(nextState);

    if (nextState) {
      router.push("/habits");
    } else {
      router.push("/tasks");
    }
  };

  useEffect(() => {
      const loadHabits = async () => {
          try {
              const token = localStorage.getItem("jwt");
              const userDocumentId = localStorage.getItem("userDocumentId");

              if (!token || !userDocumentId) {
                  console.error("Missing auth token or userDocumentId");
                  setLoading(false);
                  return;
              }

              const res = await fetch(`/api/habits?userDocumentId=${userDocumentId}`, {
                  headers: { Authorization: `Bearer ${token}` }
              });

              if (!res.ok) throw new Error("Failed to fetch habits");
              const json = await res.json();

              // Strapi returns data in array format
              const entries = Array.isArray(json.data) ? json.data : [];

              const formatted = entries.map((habit) => ({
                  documentId: habit.documentId,
                  habitName: habit.habitName,
                  habitTarget: habit.habitTarget,
                  habitCycle: habit.habitCycle || "Daily",
                  habitProgress: habit.habitProgress || 0,
                  habitDescription: habit.habitDescription || "",
              }));

              setHabits(formatted);
          } catch (err) 
          {
            console.error("Error fetching habits:", err);
          } finally {
              setLoading(false);
          }
      };

      loadHabits();
  }, []);


  return (
    <>
      <div className="empty-page-layout">
        <div className="navbar-placeholder">
          <MainNavbar />
        </div>

        <div className="mobile-navbar">
          <div className="logo">
            <Image src={logo} alt="Logo" width={35} height={35} />
          </div>

          <div className="navBarIcon">
            <FontAwesomeIcon icon={faBars} />
          </div>
        </div>

        <div className="content">
          <div className="topButtons">
            <div className="toggleBtn">
              <input 
                type="checkbox" 
                id="check"
                onChange={handleToggle} 
                checked={isHabits} 
              />
              <label htmlFor="check" className="button"></label>
              <span id="tglHabits">Habits</span>
            </div>

            <div className="searchBar">
              <FontAwesomeIcon
                icon={faSearch}
                style={{ color: "#A9A9A9", marginRight: "8px" }}
              />
              <input type="text" id="searchBar" placeholder=" Search here..." />
            </div>

            <div className="topBtns">
              <button className="sortFilterCreate" id="searchButton">
                <a href="#">
                  <FontAwesomeIcon icon={faSearch} />
                  <span className="mobileDisplayNone"></span>
                </a>
              </button>

              <div className="sort-filter-create-container">

                <SortPopup />

                <button className="sortFilterCreate">
                  <a href="/create-habit">
                    <FontAwesomeIcon icon={faPlus} />
                    <span className="mobileDisplayNone">&nbsp;Create</span>
                  </a>
                </button>
              
              </div>
            </div>
          </div>

          <div className="content-wrapper">
            <div className="content-placeholder">
              <div className="tbl">
                <div className="list-entry">
                  <ul className="list_entry_ul">
                    <li className="list-item">Habits</li>
                    <li className="list-item">Target</li>
                    <li className="list-item">Status</li>
                    <li className="list-item">Progress</li>
                    <li className="list-item">Description</li>
                    <li className="list-item">Edit/Delete</li>
                  </ul>

                  {/* map habit entries */}
                  {habits.map((habit) => (
                    <HabitEntry
                      key={habit.documentId}
                      documentId={habit.documentId}
                      habit_name={habit.habitName}
                      target={habit.habitTarget}
                      progress={habit.habitProgress}
                      description={habit.habitDescription}
                      status={habit.habitCycle}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <button className="pageButton">
              <a href="#">&lt;</a>
              <a href="#">
                &nbsp;&nbsp;&nbsp;&nbsp;Page&nbsp;&nbsp;&nbsp;&nbsp;
              </a>
              <a href="#">&gt;</a>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .empty-page-layout {
          display: flex;
          flex-direction: row;
          background-color: #ededed;
        }

        .navbar-placeholder {
          flex: 0 0 auto;
        }

        .mobile-navbar {
          display: none;
        }

        .topButtons {
          display: flex;
          flex-flow: wrap;
          margin-top: 1em;
          background-color: #ffffff;
          padding: 0.3em 0.3em;
          gap: 1em;
          align-items: center;
          width: 95%;
          border-radius: 8px;
          justify-content: center;
        }

        .toggleBtn {
          margin-left: 0.2em;
          white-space: nowrap;
          margin-right: auto;
          border-radius: 10px;
          display: flex;
          background-color: #fff;
          align-items: center;
        }

        .button {
          background-color: #d2d2d2;
          width: 2em;
          height: 1em;
          border-radius: 20px;
          cursor: pointer;
          position: relative;
          transition: 0.2s;
          margin-right: 0.5em;
        }

        .button::before {
          position: absolute;
          content: "";
          background-color: #fff;
          width: 0.9em;
          height: 0.9em;
          border-radius: 100px;
          margin: 0.05em;
          transition: 0.2s;
        }

        #check {
          display: none;
        }

        input:checked + .button {
          background-color: #2b7fff;
        }

        input:checked + .button::before {
          transform: translateX(1em);
        }

        .searchBar {
          background-color: white;
          position: absolute;
          border-radius: 25px;
          padding: 0 1em;
          justify-content: center;
          align-items: center;
        }

        #searchBar {
          background-color: white;
          border: none;
        }

        .topBtns {
          background-color: white;
        }

        .sortFilterCreate {
          border: none;
          border-radius: 10px;
          margin-left: 1em;
          padding: 0.3em 1em;
          background-color: #2b7fff;
        }

        .sort-filter-create-container {
          display: flex;
          gap: 0.5em;
        }

        #searchButton {
          display: none;
        }

        .content {
          flex: 1;
          padding-left: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          overflow: auto;
          min-width: 800px;
        }

        .content-wrapper {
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
          padding: 0.5rem 2rem;
          margin: 1em;
          width: 95%;
          height: 95%;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          display: flex;
          justify-content: center;
          text-align: center;
        }

        .tbl {
          width: 100%;
          overflow-x: auto;
        }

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
          color: #6d6d6d;
          font-size: 11px;
          font-weight: bold;
          padding-bottom: 15px;
          text-align: center;
        }

        .list-item {
          padding: 0 10px;
          font-family: roboto;
          font-size: 12px;
          justify-content: center;
          align-items: center;
        }

        .pageButton {
          border: none;
          border-radius: 10px;
          padding: 0.2em 1em;
          margin-bottom: 1em;
          background-color: #2b7fff;
        }

        @media (max-width: 768px) {
          .empty-page-layout {
            flex-direction: column;
          }

          .navbar-placeholder {
            display: none;
          }

          .mobile-navbar {
            display: flex;
            background-color: #fff;
            font-size: 1.5em;
          }

          .navBarIcon {
            margin-left: auto;
            justify-content: center;
            padding: 0.3em 1em 0 1em;
          }

          .logo {
            margin-right: auto;
            justify-content: center;
            padding: 0.3em 1em 0 1em;
          }

          .content {
            min-width: auto;
            width: 100%;
          }

          .topButtons {
            background-color: #fff;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            padding: 0.5em;
            gap: 0.5em;
          }

          .toggleBtn {
            flex: 0 0 auto;
            display: flex;
            align-items: center;
            white-space: nowrap;
            width: auto;
            height: auto;
            margin-right: auto;
            padding: 0.02em 0.4em;
          }

          .searchBar {
            display: none;
          }

          .topBtns {
            display: flex;
            flex: 0 0 auto;
            flex-direction: row;
            flex-wrap: nowrap;
          }

          .sortFilterCreate {
            flex: 0 0 auto;
            font-size: 0.85em;
            padding: 0.2em 0.1em;
            white-space: nowrap;
            border-radius: 0;
          }

          .mobileDisplayNone {
            display: none;
          }

          .list_entry_ul li {
            display: none;
          }

          #searchButton {
            display: block;
          }
        }
      `}</style>
    </>
  );
};

export default Habits;
