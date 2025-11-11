import React, { useEffect, useState } from 'react'

const CountDown = () => {

    const [timeRemaining, setTimeRemaining]=useState(600)
    const [isRunning, setIsRunning]=useState(true);

    const formatTime=(seconds)=>{
        const mins=Math.floor(seconds/60);
        const secs=seconds%60;
        return `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`
    }

    useEffect(()=>{
        if(!isRunning) return;
        if(timeRemaining<=0) return;

        const intervalId=setInterval(()=>{
            setTimeRemaining((prev)=>prev-1)
        },1000)
        return ()=>clearInterval(intervalId);
    }, [isRunning,timeRemaining])

    useEffect(()=>{
        if(timeRemaining===0){
            setIsRunning(false)
        }
    },[timeRemaining])
  return (
    <div style={{textAlign:"center",padding:"50px"}}>
        <h1>Countdown Timer</h1>
        <h2>{formatTime(timeRemaining)}</h2>
        <button onClick={()=>setIsRunning((prev)=>!prev)} style={{backgroundColor:"lightblue"}}>
            {isRunning ? "Pause" : "Resume"}
        </button>
    </div>
  )
}

export default CountDown