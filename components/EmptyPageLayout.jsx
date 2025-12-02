import React from "react";
import MainNavbar from "./MainNavbar";

const EmptyPageLayout = ({ children }) => {
    return (
        <div className="empty-page-layout">
            <div className="navbar-placeholder">
                <MainNavbar />
            </div>
            <div className="content-wrapper">
                <div className="content-placeholder">
                    {children}
                </div>
            </div>

            <style jsx>{`
                
                .empty-page-layout {
                    display: flex;
                    flex-direction: row;
                    min-height: 100vh;
                    height: auto;
                    background-color: #ededed;
                }
                .navbar-placeholder {
                    flex: 0 0 auto;
                }
                .content-wrapper{
                    flex: 1;
                    display: flex;
                    justify-content: center;
                    align-items: flex-start;
                    padding: 2rem 0;
                    overflow: auto;
                    margin: auto;
                    container-type: inline-size;
                }
                .content-placeholder {
                    background-color: white;
                    border-radius: 8px;
                    padding: 2rem;
                    width: 80%;
                    max-width: 1600px;
                    min-height: 70%;
                    min-width: 300px;
                    height: auto;
                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    }
            `}</style>
        </div>
    );
};

export default EmptyPageLayout;