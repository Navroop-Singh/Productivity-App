import React from 'react';


function BasicPopup({ 
    isOpen, 
    onClose, 
    title, 
    textAlign = "left", //can be left or center
    children,
    footer  //footer will be used for buttons (Apply, Cancel)
}) {
    if (!isOpen) return null;


    return (
        <>
            <div className='popup-overlay' onClick={onClose}>
                <div className='popup-container' onClick={(e) => e.stopPropagation()}>
                    <div className={`header ${textAlign}`}>
                        <h2 className='popup-title'>{title}</h2>
                        
                    </div>

                    <div className={`content ${textAlign}`}>{children}</div>

                    <div className='footer'>{footer}</div>
                </div>
            </div>

            <style jsx>{`
                .popup-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                }    

                .popup-container {
                    display: flex;
                    flex-direction: column;
                    background: #EDEDED;
                    border-radius: 10px;
                    box-shadow: 0 6px 20px rgba(0,0,0,0.2);
                    width: 100%;
                    max-width: 420px;
                    padding: 2.5rem;
                    position: relative;
                    animation: fadeIn 0.2s ease;
                    gap: 2rem;

                }

                .popup-header {
                    display: flex;

                }

                .header.left {
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-start;
                }

                .header.center {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;       
                    text-align: center;  
                }

                .popup-title {
                    font-size: 1.2rem;
                    font-weight: bold;
                    color: black;
                    
                }

                .content.left {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    flex: 1;
                    gap: 0.75rem;
                }

                .content.center {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    flex: 1;
                    gap: 0.75rem;
                }

                .footer {
                    display: flex;
                    flex-direction: row;
                    justify-content: center;
                    align-items: center;
                    gap: 0.75rem;
                    
                }

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: scale(0.9);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1)
                    }
                }

                @media (max-width: 480px) {
                    .popup-container {
                        padding: 1rem;
                        max-width: 90%;
                        
                    }
                    .popup-title {
                        font-size: 1rem;
                    }
                }
            `}</style>
        
        </>
    )
}

export default BasicPopup