import React from 'react'

const Footer = () => {
  return (
   

<footer className="bg-neutral-primary-soft rounded-base shadow-xs m-4">
    <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
            <a href="https://flowbite.com/" className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
                <img src="logo.png" className="h-10" alt="Flowbite Logo" />
                <span className="text-heading self-center text-2xl font-semibold font-mono whitespace-nowrap">CyberSpace</span>
            </a>
            <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-body sm:mb-0">
                <li>
                    <a href="#" className="hover:underline font-mono me-4 md:me-6">About</a>
                </li>
                <li>
                    <a href="#" className="hover:underline me-4 font-mono md:me-6">Privacy Policy</a>
                </li>
                <li>
                    <a href="#" className="hover:underline me-4 font-mono md:me-6">Licensing</a>
                </li>
                <li>
                    <a href="#" className="hover:underline font-mono">Contact</a>
                </li>
            </ul>
        </div>
        <hr className="my-6 border-default sm:mx-auto lg:my-8" />
        <span className="block text-sm text-body sm:text-center">© 2026 <a href="https://google.com/" className="hover:underline font-mono">CyberSpace™</a>. All Rights Reserved.</span>
    </div>
</footer>


  )
}

export default Footer
