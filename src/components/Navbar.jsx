 import { useState } from "react";
import { FaWindows } from "react-icons/fa";
import Swal from "sweetalert2";
import {
  QuestionMarkCircleIcon,
  BookOpenIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/solid";

export default function Navbar({ setLoggedIn }) {
  const [open, setOpen] = useState(false);

  const scrollToFAQ = () => {
    document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const scrollToLearn = () => {
    document.getElementById("learn")?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const handleLogout = () => {
    Swal.fire({
  icon: "info",
  title: "Logged Out",
  text: "You have been logged out successfully",
});

      localStorage.removeItem("user");
  setLoggedIn(null);// ✔️ এখন ঠিক কাজ করবে
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white border-b border-gray-300 shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 h-16">

        {/* LEFT Branding */}
        <div className="flex items-center gap-3">
          <span>English</span>
          <FaWindows className="text-blue-600 text-xl" />
          <div className="text-gray-600 cursor-pointer hover:text-black">
            জানালা
          </div>
        </div>

        {/* RIGHT Buttons */}
        <div className="flex items-center gap-2">

          <button
            onClick={scrollToFAQ}
            className="flex items-center gap-1 px-3 py-1 border border-[#422AD5] bg-[#F8F8F8] text-[#422AD5] rounded-lg"
          >
            <QuestionMarkCircleIcon className="w-4 h-4" />
            FAQ
          </button>

          <button
            onClick={scrollToLearn}
            className="flex items-center gap-1 px-3 py-1 border border-[#422AD5] bg-[#F8F8F8] text-[#422AD5] rounded-lg"
          >
            <BookOpenIcon className="w-4 h-4" />
            Learn
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1 px-3 py-1 border border-[#422AD5] bg-[#F8F8F8] text-[#422AD5] rounded-lg"
          >
            <ArrowRightOnRectangleIcon className="w-4 h-4" />
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}
