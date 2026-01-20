import React, { useContext, useState } from "react";
import {assets} from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { ShopContext } from "../context/ShopContext";
import SearchBar from "./SearchBar";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { setShowSearch } = useContext(ShopContext);
  return (
    <div className="flex flex-col">
      <div className="flex justify-between items-center py-5">
        <Link to="/"><img src={assets.logo} alt="logo" className="w-28" /></Link> 
        <ul className="hidden sm:flex gap-5">
          <NavLink to="/" className="flex flex-col items-center gap-1">
            <p>Home</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-red-700 hidden" />
          </NavLink>
          <NavLink to="/collections" className="flex flex-col items-center gap-1">
            <p>Collections</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-red-700 hidden" />
          </NavLink>
          <NavLink to="/about" className="flex flex-col items-center gap-1">
            <p>About</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-red-700 hidden" />
          </NavLink>
          <NavLink to="/contact" className="flex flex-col items-center gap-1">
            <p>Contact</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-red-700 hidden" />
          </NavLink>
        </ul>
        <div className="flex items-center gap-5">
          <SearchIcon onClick={() => setShowSearch(true)} className="cursor-pointer" />
          <div className="group relative">
            <AccountCircleIcon className="cursor-pointer" />
            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
              <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
                <p className="cursor-pointer hover:text-black"> Profile</p>
                <p className="cursor-pointer hover:text-black"> Logout</p>
              </div>
            </div>
          </div>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 cursor-pointer sm:hidden"
          onClick={() => setVisible(true)}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5"
          />
        </svg>
        <div
          className={`absolute top-0 bottom-0 overflow-hidden bg-white trasition-all ${
            visible ? "w-full" : "w-0"
          }`}
        >
          <div className="flex flex-col text-grey-600">
            <div
              className="flex item-center gap-4 p-3 cursor-pointer"
              onClick={() => setVisible(false)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 rotate-90">
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
              <p>Back</p>
            </div>
            <NavLink onClick={()=>setVisible(false)} to="/" className="py-2 pl-6 border">Home</NavLink>
            <NavLink onClick={()=>setVisible(false)} to="/collections" className="py-2 pl-6 border">Collections</NavLink>
            <NavLink onClick={()=>setVisible(false)} to="/about" className="py-2 pl-6 border">About</NavLink>
            <NavLink onClick={()=>setVisible(false)} to="/contact" className="py-2 pl-6 border">Contact</NavLink>
          </div>
        </div>
      </div>
      <SearchBar />
    </div>
  );
};

export default Navbar;
