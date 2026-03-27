import React from 'react'
import Image from 'next/image';
import Typewriter from '@/components/Typewriter';


const page = () => {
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



{/* Text Content */}
<div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
<img src="face.gif" alt="Description of the animated image" width={100} height={200} className='rounded-full aspect-square object-cover h-100 w-100'></img>
 
<div className="text-7xl font-bold font-mono text-green-950">
  
  <Typewriter text="Welcome To Cyberguard..." speed={200} />
  </div>
  <div>
  <h1 className='text-2xl font-mono'>An Ai powered cybersecurity assistent , </h1>
  <h1 className='text-2xl font-mono'>To start click on terminal icon</h1>
</div>
<a href='/terminal'><img src="terminal2.png" alt="Description of the animated image" width={50} height={50} className='rounded-full aspect-square object-cover h-30 w-30'></img></a>
</div>

</div>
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



{/* Text Content */}
<div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">

    
  
  <div className='relative h-90 w-220 top-40 justify-items-center right-120'>
  <img src="cyber.png" alt="Description of the animated image" width={100} height={200} className='h-full w-150 relative left-25'></img>
  </div>
  <div className="mt-4 relative bottom-30 left-80 text-2xl w-180 h-90 ">
  <h1 className="text-5xl relative bottom-70 font-mono left-20 font-bold">About CyberGuard</h1>
    <h2 className='relative font-mono bottom-50'>CyberGuard is an AI-powered cybersecurity assistant designed to 
    protect users from modern digital threats such ass phishing emails, malicious links, and 
    network intrusions. In today’s fast-evolving digital world, cyberattacks are becoming more 
    sophisticated, and traditional security methods are no longer enough. CyberGuard aims to 
    bridge this gap by combining artificial intelligence with real-time threat detection.
    </h2>
    
    <h2 className=' relative font-mono bottom-30'>
    Our platform is built to simplify cybersecurity for everyone — from beginners to professionals.
     Whether you are checking a suspicious email or monitoring potential threats, CyberGuard provides
      intelligent, fast, and reliable solutions.
      </h2>
    </div>
    
    
</div>

</div>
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



{/* Text Content */}
<div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">

    
<h1 className="text-5xl relative bottom-60 font-mono font-bold">Features of CyberGuard</h1>
  <div className='flex  w-screen h-80 relative bottom-25'>
    <div className='relative left-40'>
  <img src="malicious.png" alt="Description of the animated image" width={100} height={200} className='rounded-full aspect-square object-cover h-60 w-60'></img>
  <p className='font-mono'>Malicious
    File Scanner
  </p>

  </div>
  <div className='relative left-80'>
  <a href='/terminal'><img src="phishing.png" alt="Description of the animated image" width={100} height={200} className='rounded-full aspect-square object-cover h-60 w-60'></img></a>
  <p className='font-mono'>Check Phishing Email</p>
  </div>
  <div className='relative left-120'>
  <a href='/terminal'><img src="network.png" alt="Description of the animated image" width={100} height={200} className='rounded-full aspect-square object-cover h-55 w-55'></img></a>
  <p className='font-mono'>Network Intrusion Detection</p>
  </div>
  </div>

</div>

</div>
    </>
  )
}

export default page
