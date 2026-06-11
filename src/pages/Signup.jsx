import React from "react";
import {Link} from 'react-router-dom'
const Signup = () => {
  return (
    <div className="bg-black text-1xl  text-white h-screen flex justify-center items-center  ">
      <div className="">
        <form
          className="flex gap-5 flex-col justify-center items-center border px-10 py-20 rounded-4xl" 
          action=""
        >
          <div>
            <label htmlFor="">Username : </label>
            <input
              type="text"
              className="placeholder:text-neutral-500 focus:outline-none"
              placeholder="Enter Your Username"
            />
          </div>
          <div>
            <label htmlFor="">Email : </label>
            <input
              type="text"
              className="placeholder:text-neutral-500 focus:outline-none"
              placeholder="Enter Your Username:"
            />
          </div>
          <div>
            <label htmlFor="">Password : </label>
            <input
              type="text"
              className="placeholder:text-neutral-500 focus:outline-none"
              placeholder="Enter Your Username:"
            />
          </div>
          <div>
            <label htmlFor="">Confirm Password : </label>
            <input
              type="text"
              className=" placeholder:text-neutral-500 focus:outline-none"
              placeholder="Enter Your Username:  "
            />
          </div>
          <div>
            <button className="bg-white text-black px-4 py-2 rounded-2xl font-bold hover:text-white hover:bg-violet-600 hover:transition-colors hover:cursor-pointer">Signup</button>
          </div>
          <div>
            SignUp with google
          </div>
          <div>
            <p>Already have a account ? <Link to={"/login"} className="text-blue-500 font-semibold">Login In</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
