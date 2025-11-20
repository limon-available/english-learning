 import React, { useState } from "react";

export default function Login({ onSuccess }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (password !== "123456") {
      alert("Incorrect password");
      return;
    }

    alert("Login successful");
    onSuccess(name.trim());
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Login</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-md border-gray-200 shadow-sm px-3 py-2"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-md border-gray-200 shadow-sm px-3 py-2"
            placeholder="Enter password"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#422AD5] text-white py-2 rounded-lg hover:bg-[#341fb1]"
        >
          Login
        </button>

      </form>
    </div>
  );
}
