
"use client";
import { useState } from "react";
import React from 'react'
import { useRouter } from 'next/navigation';


export default function Dashboard() {
    const [text, setText] = useState("");
    const [result, setResult] = useState("");

    const handleRecheck = () => {
      setText("");
      setResult("");
    };
  
    const checkEmail = async () => {
      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });
  
      const data = await res.json();
  
      setResult(
        `${data.result} (${(data.confidence * 100).toFixed(2)}%)`
      );
    };
  
  return (
    <>
     <div className="relative h-screen w-full overflow-hidden">

{/* Background Video */}
<video
  autoPlay
  loop
  muted
  playsInline
  className="absolute top-0 left-0 w-full h-full object-cover"
>
  <source src="/video2.mp4" type="video/mp4" />
</video>
    <div className="h-screen w-screen z-10 flex">
  

    
    <div className="h-150 w-200 justify-items-center top-20 bottom-0 left-20 absolute">
    
      <h1 className=" text-4xl relative right-50 font-extrabold text-green-900">CHECK YOUR EMAIL</h1>

      <center><textarea className="block w-full p-3 border border-red-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 placeholder-white text-white"
        rows="10"
        cols="90"
        placeholder="Paste email here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      /> </center>

      <br /><br />

      <center><button onClick={checkEmail} className="bg-red-700 h-10 w-35">Check</button></center>
      <br></br>
      <h1 className="text-white text-2xl">check another email</h1>
      <br></br>
      <center><button onClick={handleRecheck} className="bg-blue-900 h-10 w-35">recheck</button></center>
     
      </div>
      {/* z-10 use kar rahe hai video ke upar div dikhne ya khuch likne ke liye   */}
    
      <div className="h-80 z-10 w-100 relative top-40 left-250">


<h2 className="text-green-800 text-5xl">{result}</h2>
</div>

      </div>
      </div>
    
    
    </>
  )
}


