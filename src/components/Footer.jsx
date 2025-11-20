 import { FaWindows,FaFacebook,FaInstagram,FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="w-full border-t py-6 mt-16">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">

        {/* Left Section */}
        <div className="flex flex-col gap-2">
          
          {/* Language Row */}
          <div className="flex items-center gap-3">
            <span>English</span>
            <FaWindows className="text-blue-600 text-xl" />
            <div className="text-gray-600 cursor-pointer hover:text-black">
              জানালা 
            </div>
          </div>

          {/* Text section below */}
          <div className="flex flex-col leading-tight">
            
            <p className="text-base font-semibold text-black">ইংলিশ শিখুন সহজে</p>
             <h2 className="text-sm text-black-700">Providing Ed-Tech from 2025</h2>
          </div>

        </div>

        {/* Right Social Links */}
        <div className="flex flex-col text-black-600 text-xl">
          <p className="text-small font-semibold mb-2">Follow Us</p>
          <div className="flex space-x-4 ">
                {/* Facebook */}
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FaFacebook className="cursor-pointer hover:text-blue-600" />
            </a>

            {/* Twitter */}
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FaTwitter className="cursor-pointer hover:text-blue-400" />
            </a>

            {/* Instagram */}
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FaInstagram className="cursor-pointer hover:text-pink-500" />
            </a>
 </div>
        </div>

      </div>
    </div>
  );
}
