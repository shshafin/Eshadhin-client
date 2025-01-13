import { Moon, ShoppingCart, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Eshadhin from "../assets/logo.png";
import { useAppSelector } from "../redux/hooks";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const products = useAppSelector((store) => store.cart.products);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  // Run once when component mounts to set initial theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const initialTheme = savedTheme || "light";
    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
  }, []); // Empty dependency array means this runs once on mount

  // Handle theme changes
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <header className="bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 text-white py-4 shadow-lg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-30 pointer-events-none"></div>
      <nav className="container mx-auto flex items-center justify-between px-4 relative z-10">
        {/* Logo */}
        <Link to="/">
          <img
            src={Eshadhin}
            alt="Eshadhin Logo"
            className="w-32 drop-shadow-lg"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <ul className="flex items-center space-x-6">
            <li>
              <Link
                className="text-lg font-semibold hover:text-yellow-300 transition duration-300"
                to="/products">
                Products
              </Link>
            </li>
            <li>
              <a
                className="text-lg font-semibold hover:text-yellow-300 transition duration-300"
                href="/login">
                Login
              </a>
            </li>
            <li className="relative">
              <Link
                className="text-lg font-semibold hover:text-yellow-300 transition duration-300"
                to="/cart">
                <ShoppingCart size={24} />
              </Link>
              {products.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-black rounded-full text-sm w-5 h-5 flex items-center justify-center">
                  {products.length}
                </span>
              )}
            </li>
            <li>
              <label className="swap swap-rotate">
                <input
                  type="checkbox"
                  onChange={toggleTheme}
                  checked={theme === "dark"}
                  className="hidden"
                />
                <Sun className="swap-on w-6 h-6" />
                <Moon className="swap-off w-6 h-6" />
              </label>
            </li>
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={handleMenuToggle}
            className="text-white focus:outline-none">
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-6 h-6">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-6 h-6">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <ul className="md:hidden flex flex-col items-center bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 text-white py-4 space-y-4 relative z-10">
          <li>
            <Link
              className="text-lg font-semibold hover:text-yellow-300 transition duration-300"
              to="/products"
              onClick={handleMenuToggle}>
              Products
            </Link>
          </li>
          <li>
            <a
              className="text-lg font-semibold hover:text-yellow-300 transition duration-300"
              href="/about"
              onClick={handleMenuToggle}>
              About
            </a>
          </li>
          <li className="relative">
            <Link
              className="text-lg font-semibold hover:text-yellow-300 transition duration-300"
              to="/cart"
              onClick={handleMenuToggle}>
              <ShoppingCart size={24} />
            </Link>
            {products.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-black rounded-full text-sm w-5 h-5 flex items-center justify-center">
                {products.length}
              </span>
            )}
          </li>
          <li>
            <label className="swap swap-rotate">
              <input
                type="checkbox"
                onChange={toggleTheme}
                checked={theme === "dark"}
                className="hidden"
              />
              <Sun className="swap-on w-6 h-6" />
              <Moon className="swap-off w-6 h-6" />
            </label>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Header;
