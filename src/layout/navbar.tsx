import React, { useState } from "react";
import { useCart } from "../contexts/CartContext";
import CartDropdown from "../components/CartDropdown";
import ShoppingCart from "../assets/icons/icon-cart.svg";
import avatar from "../assets/icons/images/image-avatar.png";
import hamburger from "../assets/icons/icon-menu.svg";
import close from "../assets/icons/icon-close.svg";

interface NavItem {
  label: string;
  href: string;
}

const NavBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { totalItems, toggleCart } = useCart();

  const navItems: NavItem[] = [
    { label: "Collections", href: "#collections" },
    { label: "Men", href: "#men" },
    { label: "Women", href: "#women" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = (): void => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="flex items-center justify-between px-8 lg:px-16 py-6 bg-white relative">
      <div className="container mx-auto flex items-center justify-between border-b border-gray-200 pb-4">
        {/* Left - Logo / Hamburger */}
        <div className="flex items-center gap-4">
          {/* Hamburger for mobile */}
          <button
            className="lg:hidden"
            onClick={toggleMenu}
            aria-label="Open menu"
            type="button"
          >
            <img src={hamburger} alt="Menu" className="w-6 h-6" />
          </button>

          {/* Logo */}
          <div className="text-3xl font-bold text-gray-900">
            sneakers
          </div>
        </div>

        {/* Middle - Nav Links (hidden on mobile) */}
        <ul className="hidden lg:flex items-center gap-12">
          {navItems.map((item: NavItem) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-gray-500 hover:text-gray-900 font-medium text-base transition-colors duration-200 relative group"
              >
                {item.label}
                <span 
                  className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: 'hsl(26, 100%, 55%)' }}
                ></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Right - Cart + Avatar */}
        <div className="flex items-center gap-6">
          <div className="relative">
            <button 
              className="relative p-1 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              aria-label="Shopping cart"
              type="button"
              onClick={toggleCart}
            >
              <img src={ShoppingCart} alt="Cart" className="w-6 h-6" />
              {/* Cart Badge */}
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>
            
            {/* Cart Dropdown */}
            <CartDropdown />
          </div>
          
          <img
            src={avatar}
            alt="User avatar"
            className="w-10 h-10 rounded-full object-cover cursor-pointer hover:ring-2 hover:ring-orange-200 transition-all duration-200"
          />
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={closeMenu}
              aria-hidden="true"
            />
            
            {/* Sidebar */}
            <div className="fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-out lg:hidden">
              <div className="p-6">
                {/* Close button */}
                <div className="flex justify-between items-center mb-8">
                  <div className="text-2xl font-bold text-gray-900">sneakers</div>
                  <button
                    onClick={closeMenu}
                    aria-label="Close menu"
                    type="button"
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                  >
                    <img src={close} alt="Close" className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile navigation links */}
                <ul className="space-y-4">
                  {navItems.map((item: NavItem) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="block py-3 px-4 text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg font-medium text-lg transition-all duration-200"
                        onClick={closeMenu}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default NavBar;