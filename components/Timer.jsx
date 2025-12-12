import React, { use } from "react";
import { useState, useEffect } from "react";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import 'react-circular-progressbar/dist/styles.css';
import TimerButton from "./TimerButton";
import { faPlay, faPause, faRedo } from "@fortawesome/free-solid-svg-icons";
import TimerPopup from "./TimerPopup";
import { useRouter } from "next/router";

const Timer = ({ time, sessionName, documentId }) => {

    //Timer State
    const [isRunning, setIsRunning] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(25 * 60); // Default 25 minutes or custom time thats passed in by user
    const [mode, setMode] = useState('pomodoro'); // 'pomodoro' or 'custom'

    //Pomodoro Mode State
    const pomodoroDuration = 25 * 60; // 25 minutes
    const shortBreakDuration = 5 * 60; // 5 minutes
    const [isBreak, setIsBreak] = useState(false);
    const [completedBreaks, setCompletedBreaks] = useState(0);

    const router = useRouter();

    //Custom Timer State
    const [customDuration, setCustomDuration] = useState("00:00:00");

    //Overview State
    const [breakCount, setBreakCount] = useState(0);
    const focusScore = Math.max(100 - (breakCount * 5), 0);


    //Timer Popup State
    const [showCustomTimerPopup, setShowCustomTimerPopup] = useState(false);

    // Set default time to custom if user passes one in
    useEffect(() => {
        if (time) {
            setMode('custom');
            setCustomDuration(time);
            setSecondsLeft(getTotalSeconds(time));
        }
    }, [time]);
    
    // check to see if timer is finished for custom timer
    useEffect(() => {
        if (secondsLeft === 0 && mode === "custom") {
            finishSession();
        }
    }, [secondsLeft]);

    // function to handle finishing a session
    const finishSession = async () => {
        try {
            const token = localStorage.getItem("jwt");
            const userDocumentId = localStorage.getItem("userDocumentId");
            const formattedDuration = secondsToHHMMSS(totalDuration);

            const res = await fetch("/api/worksession", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    documentId: documentId,
                    duration: formattedDuration,
                    focusScore,
                    completed: true,   
                    userDocumentId,
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                console.error("Failed to update session:", data);
                return;
            }

            router.push("/session");
        } catch (err) {
            console.error("Error finishing session:", err);
        }
    };


    //Timer Function

    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) {
                    if (mode === 'pomodoro') {
                        if (isBreak) {
                            setIsBreak(false);
                            return pomodoroDuration;
                        } else {
                            setIsBreak(true);
                            setCompletedBreaks((count) => count + 1);
                            return shortBreakDuration;
                        }
                    }

                    // Custom Mode Stop
                    if (mode === 'custom') {
                        setIsRunning(false);
                    }
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isRunning, mode, isBreak]);


    //Set Break count to 0 when switching modes
    useEffect(() => {
        setBreakCount(0);
    }, [mode]);

    //Time String Parser
    const getTotalSeconds = (timeStr) => {
        const [hh, mm, ss] = timeStr.split(':').map(Number);
        return (hh * 3600) + (mm * 60) + ss;
    }

    //Duration chosen by mode
    const totalDuration = mode === 'pomodoro'
        ? (isBreak ? shortBreakDuration : pomodoroDuration)
        : getTotalSeconds(customDuration);


     //Progress State
    const progressPercent = ((totalDuration - secondsLeft) / totalDuration) * 100;

    //Start Timer
    const startTimer = () => {
        setIsRunning(true);
    };

    //Pause Timer
    const pauseTimer = () => {
        
        if(isRunning){
            setBreakCount(previous => previous + 1);
        }
        setIsRunning(false);
    };

    //Reset Timer
    const resetTimer = () => {
        setIsRunning(false);
        if (mode === 'pomodoro') {
            setSecondsLeft(pomodoroDuration);
            setIsBreak(false);
        } else if (mode === 'custom') {
            setSecondsLeft(getTotalSeconds(customDuration));
        }
        setBreakCount(0);
    };

    const formatTime = () => {
        const minutes = Math.floor(secondsLeft / 60);
        const seconds = secondsLeft % 60;
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    const secondsToHHMMSS = (totalSeconds) => {
        const hh = Math.floor(totalSeconds / 3600);
        const mm = Math.floor((totalSeconds % 3600) / 60);
        const ss = totalSeconds % 60;

        const pad = (num) => String(num).padStart(2, "0");
        return `${pad(hh)}:${pad(mm)}:${pad(ss)}`;
    };

    useEffect(() => {
        if (mode === 'pomodoro') {
            setSecondsLeft(pomodoroDuration);
            setIsBreak(false);
        } else if (mode === 'custom') {
            setSecondsLeft(getTotalSeconds(customDuration));
        }
    }, [mode]);
  
    return (
        <div className="work-sessions-timer-page">

            <div className="timer">
                <div className="title">Select Timer Mode</div>

                <div className="mode-buttons"> 
                    <button className="timer-button"
                        onClick={() => {
                            setMode('pomodoro');
                        }}
                    >
                        Pomodoro Mode
                    </button>

                    <button className="timer-button"
                        onClick={() => {
                            setMode('custom');
                            setShowCustomTimerPopup(true);
                        }}
                    >
                        Set Timer
                    </button>

                    {showCustomTimerPopup && (
                        <TimerPopup
                            isOpen={showCustomTimerPopup}
                            onClose={() => setShowCustomTimerPopup(false)}
                            duration={customDuration}
                            setDuration={setCustomDuration}
                            onApply={(timeStr) => {
                                setCustomDuration(timeStr);
                                setMode('custom');
                                setSecondsLeft(getTotalSeconds(timeStr));
                                }
                            }
                        />
                    )}
                </div>
                
                <CircularProgressbar 
                    value={(secondsLeft / totalDuration) * 100} 
                    text={formatTime()}
                    styles={buildStyles({
                        textColor: '#8569b5',
                        pathColor: '#8569b5',
                        trailColor: '#ededed',
                    })}
                />

                <div className="controls">
                    {/* Start Button */}
                    <TimerButton 
                        onClick={startTimer} 
                        icon={faPlay}
                    />
                    
                    {/* Pause Button */}
                    <TimerButton 
                        onClick={pauseTimer}
                        icon={faPause} 
                    />
                    
                    {/* Reset Button */}
                    <TimerButton 
                        onClick={resetTimer}
                        icon={faRedo} 
                    />
                </div>

            </div>
            <div className="info-boxes">
                <div className="overview-box">
                    <div className="overview-title">Overview</div>
                    <div className="overview-content">
                        <div className="overview-item">
                            <h4>Breaks</h4>
                            <p>{breakCount}</p>
                        </div>
                        <div className="overview-item">
                            <h4>Time Remaining</h4>
                            <p>{formatTime()}</p>
                        </div>
                        <div className="overview-item">
                            <h4>Focus</h4>
                            <p>{focusScore}%</p>
                        </div>
                    </div>
                </div>
                <div className="progress-box">
                    <div className="progress-title">Progress</div>
                    <div className="progress-content">
                        <div className="progress-content-title">
                            {sessionName}
                        </div>
                        <div className="progress-wrapper">
                            <progress className="progress-bar" value={progressPercent} max="100"></progress>
                            <div className="progress-percentage">{Math.floor(progressPercent)}%</div>
                        </div>
                    </div>
                </div>
            </div>
            <style jsx>{`
                .work-sessions-timer-page {
                    display: flex;
                    flex-direction: row;
                    justify-content: center;
                    align-items: center;
                    min-width: 300px;
                }
                .timer {
                    width: 80%;
                    height: 80%;
                    margin: 20px;
                    display: flex;
                    flex-direction: column;
                    
                }
                .title {
                    font-size: 24px;
                    font-weight: bold;
                    color: #8569b5;
                    margin: 20px;
                }
                .mode-buttons {
                    display: flex;
                    justify-content: center;
                    margin-bottom: 20px;
                }
                .timer-button {
                    background-color: #8569b5;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    padding: 10px 20px;
                    margin: 0 10px;
                    cursor: pointer;
                }
                .timer-button:hover {
                    background-color: #6b4fb3;
                }
                .controls {
                    display: flex;
                    justify-content: space-around;
                    margin-top: 20px;
                }
                .info-boxes {
                    display: flex;
                    justify-content: space-around;
                    margin: 20px;
                    flex-direction: column;
                    height: 80%;
                    width: 800px;
                    gap: 150px;
                    
                }
                .overview-box, .progress-box {
                    width: 100%;
                    padding: 10px;
                }
                .overview-title, .progress-title {
                    font-size: 20px;
                    font-weight: bold;
                    color: #8569b5;
                    margin-bottom: 10px;
                }
                .overview-content {
                    display: flex;
                    justify-content: space-around;
                }
                .overview-item h4 {
                    margin: 0;
                    color: #8569b5;
                }
                .overview-item p {
                    font-size: 18px;
                    margin: 5px 0 0 0;
                }
                .progress-content-title {
                    font-size: 16px;
                    margin-bottom: 10px;
                    color: #8569b5;
                }
                .progress-wrapper {
                    position: relative;
                    width: 100%;
                }
                .progress-percentage {
                    position: absolute;
                    top: -25px;
                    right: 0;
                    font-size: 14px;
                    color: #8569b5;
                }
                .progress-bar {
                    width: 100%;
                    height: 20px;
                }

                progress::-webkit-progress-bar {
                    background-color: #8569b5;
                    border-radius: 10px;
                }
                progress::-webkit-progress-value {
                    background-color: #e9e2f7;
                    border-radius: 10px;
                }

                progress::-moz-progress-bar {
                    background-color: #8569b5;
                    border-radius: 10px;
                }

                @container (max-width: 768px) {
                    .work-sessions-timer-page {
                        flex-direction: column;
                        align-items: center;
                        min-with: 300px;
                    }
                    .timer {
                        width: 100%;
                        height: auto;
                    }
                    .info-boxes {
                        width: 100%;
                        height: auto;
                        gap: 0px;
                    }
                    .overview-content {
                        flex-direction: column;
                        align-items: center;
                    }

                    .overview-item {
                        margin-bottom: 10px;
                    }
                }


            `}</style>
        </div>
    );

};

export default Timer;