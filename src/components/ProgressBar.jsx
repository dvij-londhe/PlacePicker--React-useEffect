import { useState, useEffect } from "react";


const timer = 3000;


export default function ProgressBar() {

    const [remainingTime, setRemainingTime] = useState(timer);

    useEffect(() => {
        const intervalId = setInterval(() => {
            console.log("INTERVAL")
            setRemainingTime(currentRmainingSeconds => {
                return currentRmainingSeconds - 10;
            })
        }, 10);

        return () => {
            clearInterval(intervalId);
        }
    }, [])

    
    return (
        <progress className="w-full" value={remainingTime} max={timer} />
    );
}