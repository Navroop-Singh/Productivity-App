import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faBars, faGear } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import logo from "../../assets/logo.png";
import MainNavbar from "../../components/MainNavbar";

const UserSettings = ({ userData }) => {
  // sample userData
  userData = {
    nickname: "JohnDoe",
    birthday: "1999-01-01",
    pronouns: "he/him",
    activityStatus: "Online",
  };

  const [nickname, setNickname] = useState(userData.nickname);
  const [birthday, setBirthday] = useState(userData.birthday);
  const [pronouns, setPronouns] = useState(userData.pronouns);
  const [activityStatus, setActivityStatus] = useState(userData.activityStatus);

  const handleCancel = () => {
    setNickname(userData.nickname);
    setBirthday(userData.birthday);
    setPronouns(userData.pronouns);
    setActivityStatus(userData.activityStatus);
  };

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
          <div className="page-title">
            <FontAwesomeIcon icon={faGear} />
            <h1>Settings</h1>
          </div>
          <div className="settings-container">
            {/* LEFT — PROFILE */}
            <div className="settings-left">
              <div className="profile-icon">
                <div className="profile-circle">
                  <FontAwesomeIcon
                    icon={faUser}
                    style={{ width: "100px", height: "100px", color: "white" }}
                  />
                </div>
              </div>

              <button className="profile-btn">Change Profile</button>
            </div>

            <div className="settings-right">
              <div className="user-info">
                <h2 className="settings-title">User Info</h2>
              </div>

              <form onSubmit={(e) => e.preventDefault()}>
                <div className="field-group">
                  <label className="field-label">Nickname</label>
                  <input
                    type="text"
                    className="field-input"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">Birthday</label>
                  <input
                    type="text"
                    className="field-input"
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">Pronouns</label>
                  <input
                    type="text"
                    className="field-input"
                    value={pronouns}
                    onChange={(e) => setPronouns(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">Activity Status</label>
                  <input
                    type="text"
                    className="field-input"
                    value={activityStatus}
                    onChange={(e) => setActivityStatus(e.target.value)}
                  />
                </div>

                <div className="buttons">
                  <button className="save-button" type="submit">
                    Save
                  </button>
                  <button
                    className="cancel-button"
                    type="button"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .empty-page-layout {
          display: flex;
          flex-direction: row;
          background-color: #fff;
        }

        .navbar-placeholder {
          flex: 0 0 auto;
        }

        .mobile-navbar {
          display: none;
        }

        .page-title {
          display: flex;
          gap: 10px;
          width: 100%;
          font-size: 2em;
          align-items: center;
          padding: 20px;
          border-bottom: 2px solid #ededed;
          padding-top: 0;
          margin-top: 0;
        }

        .settings-container {
          display: flex;
          gap: 40px;
          padding: 40px;
          width: 100%;
        }

        .settings-left {
          width: 20%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        form {
          padding-left: 20px;
        }

        .profile-circle {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background-color: #b960b6ff;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .profile-icon {
          background-color: #ededed;
          padding: 40px;
          border-radius: 5%;
        }

        .profile-btn {
          margin-top: 20px;
          padding: 10px 20px;
          background-color: #eee;
          border-radius: 8px;
          border: 1px solid #ccc;
          cursor: pointer;
          color: #000;
        }

        .settings-right {
          flex: 1;
          border-left: 2px solid #e3e3e3;
        }

        .settings-title {
          margin-bottom: 20px;
          border-bottom: 3px solid #4a53e2;
          width: 120px;
          padding-bottom: 5px;
        }

        .user-info {
          padding: 0 20px;
        }

        .field-group {
          margin-bottom: 20px;
        }

        .field-label {
          display: block;
          margin-bottom: 6px;
          font-weight: 500;
        }

        .field-input {
          width: 100%;
          padding: 12px;
          background-color: #f4f4f4;
          border: 1px solid #e3e3e3;
          border-radius: 5px;
          color: #000;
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

        .buttons {
          display: flex;
          justify-content: flex-end;
          width: 100%;
          margin-top: 20px;
        }

        .cancel-button,
        .save-button {
          color: white;
          border: none;
          border-radius: 5px;
          padding: 10px 20px;
          cursor: pointer;
          width: 120px;
        }

        .save-button {
          margin-right: 10px;
          background-color: green;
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
            margin-bottom: 30px;
          }

          .content {
            min-width: auto;
            width: 100%;
          }

          .settings-container {
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 20px;
          }

          .settings-left {
            width: 100%;
          }

          .profile-circle {
            width: 200px;
            height: 200px;
          }

          .profile-icon {
            font-size: 90px;
          }

          .settings-right {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
};

export default UserSettings;
