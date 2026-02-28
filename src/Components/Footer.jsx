import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { MdMail } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
    const Links = [
    { id: 1, page: "Home", path: "/" },
    { id: 2, page: "About", path: "/About" },
    { id: 3, page: "Services", path: "/Services" },
    { id: 4, page: "Contact", path: "/Contact" },
  ];
  return (
    <div className=" text-white">

        <div className="container mx-auto grid md:grid-cols-3 gap-10">
            {/* about */}
            <div className="flex flex-col gap-4">
                <h1 className="text-orange-400 font-bold text-xl">About Us</h1>
                <p className="text-gray-300 text-sm">We are committed to delivering high-quality solutions and services to meet your needs. Our mission is to empower your digital presence.</p>
            </div>
            {/* links */}
            <div className="flex flex-col gap-4">
                <h1 className="text-orange-400 font-bold text-xl">Quick Links</h1>
                <ul>
                    <ul className="flex flex-col gap-2 text-gray-300 text-sm">
          {Links.map((link) => (
            <li
              key={link.id}
              className=" hover:text-blue-700 w-[50px] transition duration-400"
            >
              <a href={link.path}>{link.page}</a>
            </li>
          ))}
        </ul>
                </ul>
            </div>
            {/* contact */}
            <div className="flex flex-col gap-4">
                <h1 className="text-orange-400 font-bold text-xl">Contact Us</h1>
                <div>
                    <div className="flex mb-4 text-sm text-gray-300 gap-2 items-center">
                        <div className="text-orange-500 text-md"><FaLocationDot /></div>
                        <p>123 Street Name, City, Country</p>
                    </div>
                    <div className="flex mb-4 text-sm text-gray-300 gap-2 items-center">
                        <div className="text-orange-500 tetxt-lg"><FaPhone /></div>
                        <p>+123 456 7890</p>
                    </div>
                    <div className="flex text-sm text-gray-300 gap-2 items-center">
                        <div className="text-orange-500 text-lg"><MdMail /></div>
                        <p>support@example.com</p>
                    </div>
                </div>
            </div>
        </div>

        {/* خط */}
        <div className="w-full bg-gray-700 h-[1px] mt-10"></div>

        {/* footer */}
        <div className="container mx-auto flex justify-between mt-6 mb-10">
            {/* icons */}
            <div className="flex gap-4 text-md">
                <span className="rounded-full bg-orange-800 p-2 hover:bg-orange-400 transition duration-400 cursor-pointer"><FaFacebookF /></span>
                <span className="rounded-full bg-orange-800 p-2 hover:bg-orange-400 transition duration-400 cursor-pointer"><FaTwitter /></span>
                <span className="rounded-full bg-orange-800 p-2 hover:bg-orange-400 transition duration-400 cursor-pointer"><FaInstagram /></span>
                <span className="rounded-full bg-orange-800 p-2 hover:bg-orange-400 transition duration-400 cursor-pointer"><FaLinkedinIn /></span>
            </div>
            <p className="text-sm text-gray-300 items-center mt-2">© 2024 AbdulRahman Alaa. All Rights Reserved.</p>
        </div>
    </div>
  )
}

export default Footer