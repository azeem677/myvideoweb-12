"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import ImageApps from "../untils/images";
import { useRouter } from "next/navigation";
function Header({ onSearch }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value); // send search value to parent
  };
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="">
      <header className="fixed md:h-[70px] w-full top-0 z-20 border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-black/30">
        <div className=" flex flex-wrap items-center justify-between px-4 py-3">
          <div className="flex justify-center items-center space-x-5">
            {" "}
            <button
              className="p-2 rounded-xl hover:bg-slate-100"
              onClick={() => setIsOpen(true)}
            >
              <Menu className="w-6 h-6 text-white font-bold" />
            </button>
            <Image src={ImageApps.logo} width={40} height={40} alt="logo" />
            <h1 className="text-xl text-white font-semibold tracking-tight">
              My Video Hub
            </h1>
          </div>
          <div className="flex md:w-[40%] w-[50%] items-center justify-center">
            <input
              type="search"
              placeholder="Search videos..."
              value={query}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-full bg-white text-gray-500 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
          </div>
          <nav className="flex gap-4 text-sm text-white/70">
            <a className="hover:text-white" href="#videos">
              Videos
            </a>
            <a className="hover:text-white" href="#about">
              About
            </a>
          </nav>
        </div>
      </header>
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 h-screen transform bg-white shadow-xl transition-transform duration-300 ease-in-out  ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <Image src={ImageApps.logo} width={40} height={40} alt="logo" />
          <h2 className="text-lg font-semibold">My Video Hub</h2>
          <button
            className=" text-black p-2 rounded-xl hover:bg-slate-100"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>
        <nav className="p-4 space-y-2">
          <a
            onClick={() => router.push("/")}
            className="block px-3 py-2 rounded-xl hover:bg-slate-100"
          >
            Home
          </a>
          <a
             onClick={() => router.push("/home")}
            className="block px-3 py-2 rounded-xl hover:bg-slate-100"
          >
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
    </div>
  );
}

export default Header;
