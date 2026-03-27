import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div className='w-screen h-16 bg-black flex items-center justify-between px-6'>
      <div className='flex items-center gap-2'>
        <Link href='/'>
          <img src='logo.png' alt='logo' width={40} height={40} className='object-contain size-20' />
        </Link>
        <h1 className='text-white font-extrabold  font-mono text-lg'>CyberSpace</h1>
      </div>
      <div className='flex items-center gap-4'>
      <button className='font-bold font-mono text-sm text-white px-4 py-2 rounded-md border border-transparent 
  hover:bg-green-500 hover:text-black hover:scale-110 
  transition-all duration-200 ease-in-out'>
  Login
</button>
<button className='font-bold font-mono text-sm text-white px-4 py-2 rounded-md border border-transparent 
  hover:bg-green-500 hover:text-black hover:scale-110 
  transition-all duration-200 ease-in-out'>
  SignUp
</button>
<button className='font-bold font-mono text-sm text-white px-4 py-2 rounded-md border border-transparent 
  hover:bg-green-500 hover:text-black hover:scale-110 
  transition-all duration-200 ease-in-out'>
  About Us
</button>
      </div>
      <div className='flex items-center gap-4'>
        <Link href='/'>
          <img src='home.png' alt='home' width={24} height={24} className='object-contain size-9' />
        </Link>
        <Link href='https://www.instagram.com/'>
          <img src='insta.png' alt='instagram' width={24} height={24} className='object-contain size-9' />
        </Link>
      </div>

    </div>
  )
}

export default Navbar