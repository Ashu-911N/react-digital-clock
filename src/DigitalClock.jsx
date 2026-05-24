import "./DigitalClock.css";
import { useState, useEffect } from "react";

function UseEff() {

    const[theme, setTheme] = useState("dark");

    const [time, setTime] = useState(new Date());

    function toggleTheme(){
        setTheme(theme === "dark" ? "light" : "dark");
    }

    useEffect(() => {

        const timer = setInterval(() => {
            setTime(new Date());
            
        }, 1000);

        // Cleanup Function
        return () => clearInterval(timer);

    }, []);

    // Formatting Time
    const currentHour  = time.getHours();
    const ampm = currentHour >= 12 ? "AM" : "PM"; 
    const hours = String(currentHour % 12 || 12).padStart(2, "0");  
    const minutes = String(time.getMinutes()).padStart(2, "0");
    const seconds = String(time.getSeconds()).padStart(2, "0");

    return (
        <div className = {`container ${theme}`}>
            <div className="top-bar">
                <button 
                    className={`theme-btn ${theme}`}
                    onClick={toggleTheme}>
                        
                    {theme === "dark" ? "☀ Light" : "🌙 Dark"}
                </button>
            </div>
            <div className="clock-card">
                <h1 className="title">Digital Clock</h1>
            <h2 className="clock">
                {hours} : {minutes} : {seconds} {ampm}
            </h2>
            </div>
        </div>
    );
}

export default UseEff;