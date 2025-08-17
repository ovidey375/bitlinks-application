import Link from "next/link";
import React from "react";

export const Navbar = () => {
  return (
    <nav className="h-15 bg-purple-700 flex justify-between items-center px-3 text-white">
      <div className="logo font-bold text-2xl">
        <Link href="/">BitLinks</Link>
      </div>
      <ul className="flex gap-4 justify-center items-center">
        <Link href={"/"}>
          <li>Home</li>
        </Link>
        <Link href={"/about"}>
          <li>About</li>
        </Link>
        <Link href={"/shorten"}>
          <li>Shorten </li>
        </Link>
        <Link href={"/contact"}>
          <li>Contact Us</li>
        </Link>
        <li className="gap-3 flex">
          <Link href={"/shorten"}>
            <button className="bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold">
              Try now
            </button>
          </Link>
          <Link href={"https://github.com/"}>
            <button className="bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold">
              Github
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};
