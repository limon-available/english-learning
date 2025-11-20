 import { useState } from "react";
import Swal from "sweetalert2";

export default function Banner({ setLoggedIn }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!name.trim()) {
      Swal.fire({
        icon: "error",
        title: "Name Required",
        text: "Please enter your name",
      });
      return;
    }

    if (password !== "123456") {
      Swal.fire({
        icon: "error",
        title: "Wrong Password",
        text: "Please try again",
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Login Successful!",
      showConfirmButton: false,
      timer: 1500,
    });

    setLoggedIn(name.trim());
localStorage.setItem("user", name.trim());

  };

  return (
    <section className="w-full bg-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center px-6 gap-12">

        {/* LEFT TEXT */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">
            <span className="text-[#422AD5]">English</span>{" "}
            <span className="text-gray-800">is Easy!!</span>
          </h1>

          <p className="text-gray-600 leading-relaxed">
          আজ থেকেই আপনার ভাষা শেখার যাত্রা শুরু করুন । আপনি যদি নতুন হন অথবা 
            আপনার দক্ষতা বাড়াতে চান,আমাদের Interactive Lessons আপনাকে 
            নিয়ে যাবে অন্য একটি level এ 
          </p>

          <div className="bg-gray-100 p-6 rounded-xl shadow-md border w-full max-w-sm">
            <input
              type="text"
              placeholder="Enter Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 w-full rounded mb-3"
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border p-2 w-full rounded mb-4"
            />

            <button
              onClick={handleLogin}
              className="w-full bg-[#422AD5] text-white py-2 rounded-lg hover:bg-[#341fb1] transition"
            >
              Get Started
            </button>
          </div>
        </div>


        <div className="relative flex justify-center">
          
        
          <div className="absolute w-72 h-72 bg-[#E1E9FF] rounded-full -z-10 right-6 top-6"></div>

          <img
            src="/src/assets/river.jpg"
            className="w-80 h-80 rounded-full shadow-lg border-4 border-blue-400 object-cover -mt-6"
          />
        </div>
      </div>
    </section>
  );
}
