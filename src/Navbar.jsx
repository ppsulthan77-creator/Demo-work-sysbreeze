

import React, { useState } from "react";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-linear-to-r  from-green-950 to-green-800 text-white text-center py-3 text-sm font-medium">
        Botanical Excellence Archive • Free shipping above ₹499
      </div>

      {/* Main Navbar */}
      <nav className="bg-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-center justify-between h-24">

            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className=" flex items-center justify-center text-white font-bold text-xl">
                H
              </div>

              <h1 className="text-2xl font-bold text-green-950">
                HORTIBASKET
              </h1>
            </div>

            {/* Desktop Menu */}
            <ul className="hidden lg:flex items-center gap-14 font-semibold tracking-[4px] text-green-950 uppercase text-sm">
              <li className="hover:text-green-700 cursor-pointer transition">
                Collections
              </li>
              <li className="hover:text-green-700 cursor-pointer transition">
                Shop
              </li>
              <li className="hover:text-green-700 cursor-pointer transition">
                Blogs
              </li>
              <li className="hover:text-green-700 cursor-pointer transition">
                Categories
              </li>
            </ul>

            {/* Desktop Icons */}
            <div className="hidden lg:flex items-center gap-8 text-2xl text-gray-600">
              <FiSearch className="cursor-pointer hover:text-green-700" />
              <FiHeart className="cursor-pointer hover:text-green-700" />
              <FiShoppingCart className="cursor-pointer hover:text-green-700" />

              <div className="w-12 h-12 rounded-full border flex items-center justify-center cursor-pointer hover:border-green-700">
                <FiUser />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-3xl"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="lg:hidden pb-5">
              <ul className="flex flex-col gap-5 text-center font-semibold uppercase text-green-950">
                <li>Collections</li>
                <li>Shop</li>
                <li>Blogs</li>
                <li>Categories</li>
              </ul>

              <div className="flex justify-center gap-6 mt-6 text-2xl">
                <FiSearch />
                <FiHeart />
                <FiShoppingCart />
                <FiUser />
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};


export default Navbar