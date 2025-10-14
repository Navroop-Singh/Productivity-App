import React from "react";
import Image from "next/image";
import logo from '../assets/logo.png';


export default function Footer() {
    return (
        <>
            <footer>
                <div className="container">
                    <div className="items" id="logo">
                        <Image src={logo} alt="logo" height={135} width={150}/>
                    </div>

                    <div className="items">
                        <h4>Features</h4>
                        <ul>
                            <li><a href="#" >Dashboard</a></li> 
                            <li><a href="#" >Task Manager</a></li> 
                            <li><a href="#" >Work Session</a></li> 
                            <li><a href="#" >Accountability Partners</a></li> 
                        </ul>
                    </div>

                    <div className="items">
                        <h4>Company</h4>
                        <ul>
                            <li><a href="#" >About Us</a></li> 
                            <li><a href="#" >Contact Us</a></li> 
                        </ul>
                    </div>

                    <div className="items">
                        <h4>Privacy</h4>
                        <ul>
                            <li><a href="#" >Privacy Terms</a></li> 
                            <li><a href="#" >Account Setup</a></li>
                            <li><a href="#" >FAQs</a></li>
                        </ul>
                    </div>

                    <div className="items" id="copyright">
                        <p>
                            ©2025 Pancake Productivity Technologies, LLC, a Fakeforce company. All rights reserved. Various trademarks held by their respective owners.
                        </p>

                    </div>
                </div>
            </footer>

            <style jsx>{`
                footer{
                    background-color: #F0E6EF;
                    display: flex;
                    flex-direction: row;
                    justify-content: space-evenly;
                }

                .container {
                    display: grid;
                    grid-template-columns: 1.25fr 1fr 1fr 1fr 1.25fr;
                    gap: 1em;
                    max-width: 85%;
                    text-align: center;
                }

                .items{
                    color: #302640;
                    padding: 1em 3em 2em 3em;
                }

                .items ul{
                    list-style: none;
                }

                .items ul li{
                    font-size: 10px;
                    padding-top: 1.5em;
                }

                .items p{
                    font-size: 7px;
                }

                .items h4{
                    color: #292875;
                }

                #copyright{
                    display: flex;
                    align-items: flex-end;
                    padding: 0.5em 0;
                }

                #logo{
                    display: flex;
                    align-items: flex-end;
                }

                h4 {
                    color: #292875;
                }

                li {
                    color: #302640;
                }
            
            `}</style>
        </>
    );
}