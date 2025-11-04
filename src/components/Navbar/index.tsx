import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "antd";

const Navbar: React.FC = () => {
  const location = useLocation();

  const items = [
    { label: <Link to="/">Home</Link>, key: "/" },
    { label: <Link to="/about">About</Link>, key: "/about" },
    { label: <Link to="/projects">Projects</Link>, key: "/projects" },
    { label: <Link to="/blog">Blog</Link>, key: "/blog" },
    { label: <Link to="/contact">Contact</Link>, key: "/contact" },
  ];

  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          Hardik Chauhan
        </Link>
        <Menu
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={items}
          className="border-none"
        />
      </div>
    </nav>
  );
};

export default Navbar;
