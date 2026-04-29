'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RiMenu2Line } from 'react-icons/ri';
import { FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="flex justify-between items-center px-6 md:px-8 py-4 bg-gray-700 text-white">

        {/* Left */}
        <Link href="/">
          <h1 className="text-2xl md:text-3xl font-bold">TaskNest.</h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-3">
          <Link href="/Features">
            <button className="px-4 text-sm py-2 cursor-pointer border border-white rounded-md hover:bg-white hover:text-[#0a1f44] transition">
              HOW IT WORKS
            </button>
          </Link>

          <Link href="/TodoList">
            <button className="px-4 py-2 bg-black text-md rounded-md hover:bg-white hover:text-black transition">
              START NOW
            </button>
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <RiMenu2Line
            size={28}
            className="cursor-pointer"
            onClick={() => setMenuOpen(true)}
          />
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[70%] bg-gray-800 text-white transform transition-transform duration-300 z-50 
        ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <FaTimes
            size={24}
            className="cursor-pointer"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        {/* Links */}
        <div className="flex flex-col items-center gap-6 mt-10">
          <Link href="/Features">
            <button className="px-6 py-2 border border-white rounded-md hover:bg-white hover:text-black transition">
              HOW IT WORKS
            </button>
          </Link>

          <Link href="/TodoList" className='cursor-pointer'>
            <button className="px-4 py-2 cursor-pointer bg-black text-md rounded-md hover:bg-white hover:text-black transition">
              START NOW
            </button>
          </Link>
        </div>
      </div>

      {/* Overlay (optional but pro feel) */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </>
  );
}