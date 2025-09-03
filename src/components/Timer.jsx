import React, { useEffect, useRef, useState } from "react";

const Timer = () => {
  const [inputTime, setInputTime] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const playSound = () =>{
    const audio = new Audio('https://commondatastorage.googleapis.com/codeskulptor-demos/pyman_assets/ateapill.ogg')
    audio.play()
  }

  const handleStart = ()=>{
        if(!inputTime || inputTime<=0) return
        setTimeLeft(Number(inputTime))
        setIsRunning(true)
        setIsPaused(false)
  }

  const handlePause = ()=>{
        setIsPaused(prev=>!prev)
  }

  const handleReset = ()=>{
        clearInterval(intervalRef.current)
        setIsRunning(false)
        setIsPaused(false)
        setTimeLeft(0)
        setInputTime('')
  }

  useEffect(()=>{
    if(isRunning && !isPaused && timeLeft>0){
        intervalRef.current = setInterval(()=>{
            setTimeLeft(prev=>prev-1)
        },1000)
    }
    return () => clearInterval(intervalRef.current)
  },[isRunning,isPaused])

  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      setIsRunning(false)
      playSound();
    }
  }, [timeLeft, isRunning])

  return <div>
    <h2>Countdown Timer: {timeLeft>0? timeLeft+" sec":isRunning?"Time's Up":""}</h2>
    <input 
        type="number" 
        value={inputTime}    
        onChange={(e)=>setInputTime(e.target.value)}
        disabled={isRunning}
        placeholder="Enter time in seconds"
    />
    <div>
        <button onClick={handleStart} disabled={isRunning} >Start</button>
        <button onClick={handlePause} disabled={!isRunning}>{isRunning?"Pause":"Resume"}</button>
        <button onClick={handleReset}>Reset</button>
    </div>
  </div>;
};

export default Timer;
