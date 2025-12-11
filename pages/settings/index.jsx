import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faBars, faGear } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import logo from "../../assets/logo.png";
import MainNavbar from "../../components/MainNavbar";

const UserSettings = ({ userData }) => {
  // sample userData
  // userData = {
  //   nickname: "JohnDoe",
  //   birthday: "1999-01-01",
  //   pronouns: "he/him",
  //   activityStatus: "Online",
  // };

  const [fullname, setFullname] = useState(userData?.fullname || "");
  const [birthday, setBirthday] = useState(userData?.birthday || "");
  const [pronouns, setPronouns] = useState(userData?.pronouns || "");
  const [activityStatus, setActivityStatus] = useState(userData?.activityStatus || "");
  const [avatarImage, setAvatarImage] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  //Fetch profile from Strapi on component mount
  const fetchUserProfile = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("jwt");
        const userDocumentId = localStorage.getItem("userDocumentId");

        if (!token) {
          setError("Token not authenticated");
          setLoading(false);
          return;
        }
        if (!userDocumentId){
          setError("User ID not authenticated");
          setLoading(false);
          return;
        }

        console.log(userDocumentId);

        const res = await fetch(`/api/userprofile?documentId=${userDocumentId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
        });

        // const text = await res.text();
        // console.log("User Profile response:", text);
     

        if (!res.ok) throw new Error("Failed to fetch user profile");

        const data = await res.json();
        const profile = data[0].userprofile;

        localStorage.setItem("userProfileId", profile.documentId);
        const userId = localStorage.getItem("userProfileId");
        console.log("User ID set to:", userId);

        console.log("Fetched Data:", data);
        console.log("Fetched Profile:", profile);

        //Populate state with fetched profile data
        setFullname(profile?.fullname || "");
        setBirthday(profile?.birthday || "");
        setPronouns(profile?.pronouns || "");
        setActivityStatus(profile?.activityStatus || "");
      } catch (err) {
        setError(err.message);
        console.error("Fetch user profile error:", err);
      } finally {
        setLoading(false);
      }
    };



  useEffect(() => {
    fetchUserProfile();
  }, []);

  const handleCancel = () => {
    // Reset fields to original userData values
    fetchUserProfile();
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("jwt");
      const userProfileId = localStorage.getItem("userProfileId");

      if (!token || !userProfileId) {
        setError("User not authenticated");
        return;
      }

      const res = await fetch(`/api/userprofile?documentId=${userProfileId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          documentId: userProfileId,
          fullname,
          birthday,
          pronouns,
          activityStatus,
        }),
      });

      const text = await res.text();
      console.log("Update User Profile response:", text);

      if (!res.ok) throw new Error("Failed to update user profile");
      alert("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
      console.error("Update user profile error:", err);
    }
    finally {
      setLoading(false);
    }
    
  };

  function dataURLToFile(dataUrl, filename) {
    const arr = dataUrl.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);

    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }

    return new File([u8arr], filename, { type: mime });
  }



  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);

    img.onload = () => {
      const size = 300; // output size
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = size;
      canvas.height = size;

      // crop to center square
      const minSide = Math.min(img.width, img.height);
      const cropX = (img.width - minSide) / 2;
      const cropY = (img.height - minSide) / 2;

      // draw circular mask
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      // draw image cropped + scaled
      ctx.drawImage(
        img,
        cropX,
        cropY,
        minSide,
        minSide,
        0,
        0,
        size,
        size
      );

      // export base64
      const base64Img = canvas.toDataURL("image/png");

      //convert to file
      const outputFile = dataURLToFile(base64Img, "avatar.png");

      setAvatarImage(base64Img);
      setAvatarFile(outputFile);
    };
  };


  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }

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
                    {avatarImage ? (
                      <Image
                        src={avatarImage}
                        alt="Profile Photo"
                        width={150}
                        height={150}
                        className="profile-photo"
                      />
                    ) : (
                      <FontAwesomeIcon
                        icon={faUser}
                        style={{ width: "100px", height: "100px", color: "white" }}
                      />
                    )}
                  </div>
                </div>

                <input
                  type="file"
                  id="profileImageInput"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleImageUpload}
                />

                <button
                  className="profile-btn"
                  onClick={() => document.getElementById("profileImageInput").click()}
                >
                  Change Profile
              </button>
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
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">Birthday</label>
                  <input
                    type="date"
                    className="field-input"
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">Pronouns</label>
                  <select
                    className="field-input"
                    value={pronouns}
                    onChange={(e) => setPronouns(e.target.value)}
                  >
                    <option value="">Select Pronouns</option>
                    <option value="he/him">he/him</option>
                    <option value="she/her">she/her</option>
                    <option value="they/them">they/them</option>
                  </select>
                </div>


                <div className="field-group">
                  <label className="field-label">Activity Status</label>
                  <select
                    className="field-input"
                    value={activityStatus}
                    onChange={(e) => setActivityStatus(e.target.value)}
                  >
                    <option value="">Select Status</option>
                    <option value="online">Online</option>
                    <option value="offline">Offline</option>
                    <option value="busy">Busy</option>
                    <option value="away">Away</option>
                  </select>
                </div>


                <div className="buttons">
                  <button 
                  className="save-button" 
                  type="submit"
                  onClick={handleSubmit}
                  >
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
          gap: 60px;
          padding: 40px;
          width: 100%;
        }

        .settings-left {
          width: 20%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .profile-circle {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          background-color: #b960b6ff;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .profile-icon {
          background-color: #ededed;
          padding: 30px;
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
        .profile-circle {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          overflow: hidden; /* important */
          background-color: #b960b6;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .profile-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }


        .settings-right {
          flex: 1;
          border-left: 2px solid #e3e3e3;
          padding-left: 20px;
        }

        .settings-title {
          margin-bottom: 20px;
          border-bottom: 3px solid #4a53e2;
          width: 90px;
          padding-bottom: 5px;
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
          align-items: center;
          overflow: auto;
          min-width: 800px;
          margin-top: 1.5em;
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

        @media (max-width: 758px) {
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
            border-left: none;
          }
        }
      `}</style>
    </>
  );
};

export default UserSettings;

