import BasicPopup from "./BasicPopup";
import TimeInput from "./TimeInput";

function TimerPopup({isOpen, onClose, onApply, duration, setDuration}) {
    
    return (
        <BasicPopup
            isOpen={isOpen}
            onClose={onClose}
            title="Set Custom Timer"
            textAlign="center"
            footer={
                <>
                    <button className="popup-button cancel" onClick={onClose}>Cancel</button>
                    <button className="popup-button apply" 
                        onClick={() => {
                            onApply(duration);
                            onClose();
                        }}>
                            Apply
                        </button>
                </>
            }
        >
            <TimeInput 
                value={duration} 
                onChange={setDuration} 
            />
            <style jsx>{`
                .popup-button {
                    padding: 10px 20px;
                    font-size: 16px;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    margin: 0 10px;
                }
                .popup-button.cancel {
                    background-color: #ccc;
                    color: #333;
                }
                .popup-button.cancel:hover {
                    background-color: #bbb;
                }
                .popup-button.apply {
                    background-color: #8569b5;
                    color: white;
                }
                .popup-button.apply:hover {
                    background-color: #6b4fb3;
                }
            `}</style>
        </BasicPopup>
    );
}
export default TimerPopup;