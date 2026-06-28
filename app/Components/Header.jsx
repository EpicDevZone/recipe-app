import React from "react";
import Link from "next/link";
import { FaSearch } from "react-icons/fa";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#d8b65d]/40 bg-[#214539] text-white shadow-lg shadow-slate-900/15 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href={"/"} className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3c85b] text-[#17352c] shadow-md shadow-slate-950/20 transition group-hover:scale-105">
            <FaSearch className="text-xl" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">RecipeHub</h1>
            <p className="text-sm font-medium text-[#dce8df]">
              Fresh ideas every day
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 shadow-sm backdrop-blur-sm md:flex">
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-bold transition hover:bg-[#f3c85b] hover:text-[#17352c]"
          >
            Home
          </Link>
          <Link
            href="/recipes"
            className="rounded-full px-4 py-2 text-sm font-bold transition hover:bg-[#f3c85b] hover:text-[#17352c]"
          >
            Recipes
          </Link>
          <Link
            href="/about"
            className="rounded-full px-4 py-2 text-sm font-bold transition hover:bg-[#f3c85b] hover:text-[#17352c]"
          >
            About
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-[#f3c85b] hover:text-[#17352c] sm:inline-flex">
            <FaSearch className="text-sm" aria-hidden="true" />
            Search
          </button>
          <Link
            href="/recipes"
            className="hidden rounded-full bg-[#bf3b2f] px-4 py-2 text-sm font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#a93127] md:inline-flex"
          >
            Explore Recipes
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
