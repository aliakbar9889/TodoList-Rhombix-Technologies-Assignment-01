"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex items-center justify-center px-5 sm:px-8 md:px-11 py-24 sm:py-32 md:py-52 bg-[#520b15] text-white text-center">
      
      <div className="w-full max-w-4xl">
        
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-4 text-amber-300 leading-tight">
          TaskNest.
        </h1>

        <p className="mb-6 text-sm sm:text-base md:text-lg text-gray-200">
          <i>Turn your tasks into achievements — one check at a time.</i>
        </p>

        <Link href="/TodoList">
          <button className="px-5 sm:px-6 py-2 sm:py-3 bg-black rounded-xl hover:bg-white hover:text-black transition">
            GET STARTED
          </button>
        </Link>

      </div>

    </section>
  );
}