import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
      <div className="min-h-screen bg-white text-gray-900 flex flex-col">
        {/* Navbar */}
        <nav className="flex items-center justify-between px-8 py-4 border-b shadow-sm bg-white">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 border-2 border-gray-900 rounded-sm">
              <Image width={24} height={24} src="https://images.vexels.com/media/users/3/142789/isolated/preview/2bfb04ad814c4995f0c537c68db5cd0b-multicolor-swirls-circle-logo.png" alt="Logo" />
            </div>
            <h1 className="font-bold text-lg">BANKLY</h1>
          </div>
          <ul className="hidden md:flex items-center space-x-8 font-medium">
            <li className="cursor-pointer hover:text-blue-600">Home</li>
            <li className="cursor-pointer hover:text-blue-600">Explore</li>
            <li className="cursor-pointer hover:text-blue-600">Open Account</li>
            <li className="cursor-pointer hover:text-blue-600">Support</li>
          </ul>
          <button className="rounded-full bg-black text-white px-6 py-2 hover:bg-gray-800">
            <Link href="/signin">Log in</Link>
          </button>
        </nav>


        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center flex-1 text-center px-4 py-16 relative">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Manage Your <span className="text-blue-600">Finances</span> Effortlessly
          </h2>
          <p className="text-gray-600 mt-4 max-w-xl">
            Join over <span className="font-semibold text-blue-600">10,000+</span> customers using BANKLY to simplify and secure their banking experience.
          </p>


          {/* Search Bar */}
          <div className="flex flex-col md:flex-row items-center mt-10 w-full max-w-2xl border rounded-full shadow-sm overflow-hidden">
            <input
              type="text"
              placeholder="What service are you looking for?"
              className="flex-1 px-6 py-3 outline-none text-gray-700"
            />
            <input
              type="text"
              placeholder="Enter location"
              className="flex-1 px-6 py-3 border-t md:border-t-0 md:border-l outline-none text-gray-700"
            />
            <button className="rounded-none bg-black text-white px-8 py-3 hover:bg-gray-800">
              Search
            </button>
          </div>


          <a href="#" className="text-sm text-blue-600 mt-4 hover:underline">
            Advanced search
          </a>


          {/* Floating Icons */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-16 left-24 bg-blue-100 rounded-full p-4 opacity-60"></div>
            <div className="absolute top-24 right-32 bg-yellow-100 rounded-full p-4 opacity-60"></div>
            <div className="absolute bottom-20 left-1/4 bg-green-100 rounded-full p-4 opacity-60"></div>
            <div className="absolute bottom-24 right-1/4 bg-purple-100 rounded-full p-4 opacity-60"></div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default page