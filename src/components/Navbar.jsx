import { BookIcon, MenuIcon, ToggleLeftIcon, XIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";

import DropSectionButton from "./DropSectionButton";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <div className="flex justify-between bg-black text-white py-4 items-center ">
        <Link to={"/"}>
          <BookIcon className="size-7 " />
        </Link>
        <div className="hidden md:flex gap-12">
          <Link  to={"/convert"}>Convert</Link>
          <Link  to={"/merge"}>Merge</Link>
          <Link  to={"/split"}>Split</Link>
          <Link  to={"/protect"}>Protect</Link>
          <Link  to={"/unlock"}>Unlock</Link>
          <Link  to={"/compress"}>Compress</Link>
        </div>
        <div className="flex gap-4 justify-center items-center">
          <button 
            className="md:hidden"
            onClick={() => {
              setIsOpen(!isOpen);
            }}
          >
            {isOpen ?<XIcon />  :<MenuIcon /> }
          </button>
          <DropSectionButton v1={"Default"} v2={"Retro"} v3={"Cyberpunk"} v4={"Valentine"} v5={"Aqua"} />
          <Link className=" border-3 rounded-2xl px-4 py-1 hover:bg-white hover:text-black " to={"/login"}>Login</Link>
          <Link className=" border-3 rounded-2xl px-4 py-1 hover:bg-white hover:text-black" to={"/signup"}>SignUp</Link>
        </div>
      </div>
      {isOpen&& (
        <div className="flex flex-col justify-between items-center gap-3  bg-black">
            <Link className=" border-3  rounded-2xl px-5 py-2 bg-black text-white hover:bg-white hover:text-black" to={"/convert"}>Convert</Link>
            <Link className=" border-3  rounded-2xl px-5 py-2 bg-black text-white hover:bg-white hover:text-black" to={"/merge"}>Merge</Link>
            <Link className=" border-3  rounded-2xl px-5 py-2 bg-black text-white hover:bg-white hover:text-black" to={"/split"}>Split</Link>
            <Link className=" border-3  rounded-2xl px-5 py-2 bg-black text-white hover:bg-white hover:text-black" to={"/protect"}>Protect</Link>
            <Link className=" border-3  rounded-2xl px-5 py-2 bg-black text-white hover:bg-white hover:text-black" to={"/unlock"}>Unlock</Link>
            <Link className=" border-3  rounded-2xl px-5 py-2 bg-black text-white hover:bg-white hover:text-black mb-5" to={"/compress"}>Compress</Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;


