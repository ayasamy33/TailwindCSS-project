import { useState } from "react";
import { logo } from "../assets";
import { FaBars } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";


const Navbar = () => {
  const [open, setOpen] = useState(false)
  const Links = [
    { id: 1, page: "Home", path: "/" },
    { id: 2, page: "About", path: "/About" },
    { id: 3, page: "Contact", path: "/Contact" },
    { id: 4, page: "Support", path: "/Support" },
    { id: 5, page: "Pricing", path: "/Pricing" },
  ];

  return (
    <div className="w-full h-[70px]">
      <div className="container mx-auto flex justify-between items-center text-white h-full px-4">
        <div className="flex font-bold items-center gap-2 text-3xl">
          <img src={logo} alt="logo" className="w-10" />
          <h1>Coffe</h1>
        </div>

        <ul className="hidden md:flex items-center gap-8 text-lg">
          {Links.map((link) => (
            <li
              key={link.id}
              className="px-2 py-1 hover:bg-[#7b3f45ad] transition duration-500 rounded"
            >
              <a href={link.path}>{link.page}</a>
            </li>
          ))}
        </ul>

        <div>
          <button className="hidden md:flex border px-4 py-2 rounded hover:border-orange-400 hover:text-orange-400 transition duration-500 font-medium">
            Get Started
          </button>
        </div>
        
        {/* mobile icon */}
        <div className="md:hidden cursor-pointer relative" onClick={() => setOpen(!open)}>
          {!open? <FaBars fontSize="20px" /> : <IoMdClose fontSize="20px" />}
        </div>

      </div>
      
      {/* Mobile Dropdowm */}
      <div className={`fixed flex flex-col gap-5 px-4 top-0 right-0 text-white bg-[#3f181c] h-[100vh] w-[200px] ${open ? "translate-x-0" : "translate-x-full"} transition-transform duration-500 ease-in-out `}>

        <div className="absolute cursor-pointer top-4 left-2 " onClick={() => setOpen(false)}>
          <IoMdClose fontSize="26"/>
        </div>

        <ul className="flex flex-col gap-7 mt-16 text-md">
          {Links.map((link) => (
            <li
              key={link.id}
              className="px-2 py-1 hover:bg-[#7b3f45ad] transition duration-500 rounded"
            >
              <a href={link.path}>{link.page}</a>
            </li>
          ))}
        </ul>

        <div>
          <button className="border px-10 py-2 rounded hover:border-orange-400 hover:text-orange-400 transition duration-500 font-medium">
            Get Started
          </button>
        </div>

      </div>


    </div>
  );
};

export default Navbar;
