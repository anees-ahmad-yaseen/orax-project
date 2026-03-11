import React, { useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";

function Navbar() {
  // mobile menu open / close
  const [menuOpen, setMenuOpen] = useState(false);

  // language dropdown open / close
  const [langOpen, setLangOpen] = useState(false);

  return (
    <nav className="bg-white shadow py-4 px-6 md:px-50">
      {/* Top Navbar */}
      <div className="flex items-center justify-between">
        {/* Logo */}
        <img src="/images/Logo.png" alt="logo" className="h-8" />

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-gray-700 ">
          <a href="#" className="hover:text-yellow-400">
            Destinations
          </a>
          <a href="#" className="hover:text-yellow-400">
            Hotels
          </a>
          <a href="#" className="hover:text-yellow-400">
            Flights
          </a>
          <a href="#" className="hover:text-yellow-400">
            Bookings
          </a>
        </div>

        {/* Right Side (Desktop) */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="hover:text-yellow-400">
            Login
          </a>

          <button className="border px-5 py-2 rounded-md hover:bg-yellow-400">
            Sign up
          </button>

          {/* Language Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center hover:text-yellow-400"
            >
              EN
              <IoMdArrowDropdown className="ml-1" />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 bg-white border rounded shadow w-20">
                <a href="#" className="block px-3 py-2 hover:bg-yellow-100">
                  EN
                </a>
                <a href="#" className="block px-3 py-2 hover:bg-yellow-100">
                  UR
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <AiOutlineClose /> : <GiHamburgerMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 border-t pt-4 flex flex-col gap-4">
          <a href="#">Destinations</a>
          <a href="#">Hotels</a>
          <a href="#">Flights</a>
          <a href="#">Bookings</a>

          <a href="#">Login</a>

          <button className="border px-5 py-2 rounded-md w-full">
            Sign up
          </button>

          {/* Mobile Language */}
          <div>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center"
            >
              EN
              <IoMdArrowDropdown className="ml-1" />
            </button>

            {langOpen && (
              <div className="ml-4 mt-2 flex flex-col gap-2">
                <a href="#">EN</a>
                <a href="#">UR</a>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
