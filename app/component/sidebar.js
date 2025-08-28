"use client"
import React from 'react'

function Sidebar() {
  return (
   <div
        className={`fixed inset-y-0 left-0 z-50 w-64 h-screen transform bg-white shadow-xl transition-transform duration-300 ease-in-out  ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <h2 className="text-lg font-semibold">My Sidebar</h2>
          <button
            className=" text-black p-2 rounded-xl hover:bg-slate-100"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>
        <nav className="p-4 space-y-2">
          <a href="#" className="block px-3 py-2 rounded-xl hover:bg-slate-100">
            Home
          </a>
          <a href="#" className="block px-3 py-2 rounded-xl hover:bg-slate-100">
            Shorts
          </a>
          <a href="#" className="block px-3 py-2 rounded-xl hover:bg-slate-100">
           Subscriptions
          </a>
          <a href="#" className="block px-3 py-2 rounded-xl hover:bg-slate-100">
            Settings
          </a>
        </nav>
      </div>
  )
}

export default Sidebar