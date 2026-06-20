import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="flex justify-between items-center p-4 shadow-md">
      <h1 className="text-xl font-bold">Zingereizer</h1>

      <ul className="flex gap-6">
        <li>Home</li>
        <li>Menu</li>
        <li>History</li>
      </ul>

      <div className="flex gap-3">
        <button>🌐 EN</button>
        <button className="bg-black text-white px-3 py-1 rounded">
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;