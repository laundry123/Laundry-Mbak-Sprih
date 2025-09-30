'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

export default function NavbarLogin() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavigate = (path) => {
    router.push(path);
    setIsOpen(false);
  };

  return (
    <nav className="bg-blue-300 shadow-md fixed w-full z-50 top-0">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo + Title */}
        <div className="flex items-center space-x-4">
          <img
            src="https://res.cloudinary.com/dds2w4rr8/image/upload/v1751098642/Screenshot_2025-06-28_150629-removebg-preview_o9fgmf.png"
            alt="Laundry Logo"
            className="h-full w-auto max-h-16"
          />
          <div className="text-xl font-bold text-black cursor-pointer">
            Laundry Mbak Suprih
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 font-bold text-gray-700 items-center">
          <li className="cursor-pointer hover:text-white px-2 py-2" onClick={() => handleNavigate('#')}>
            Beranda
          </li>
          <li className="cursor-pointer hover:text-white px-2 py-2" onClick={() => handleNavigate('/informasi')}>
            Informasi Pesanan
          </li>
          <li>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-green-600"
              onClick={() => {
                alert('Logout berhasil!');
                router.push('/');
              }}
            >
              Logout
            </button>
          </li>
        </ul>

        {/* Hamburger Button - Mobile */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-black hover:text-white">
            <FontAwesomeIcon icon={isOpen ? faTimes : faBars} size="lg" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-blue-200 px-6 py-4 space-y-4 shadow-lg">
          <div
            className="cursor-pointer font-semibold text-gray-900 hover:text-white"
            onClick={() => handleNavigate('#')}
          >
            Beranda
          </div>
          <div
            className="cursor-pointer font-semibold text-gray-900 hover:text-white"
            onClick={() => handleNavigate('/informasi')}
          >
            Informasi Pesanan
          </div>
          <button
            className="w-full bg-blue-600 text-white font-bold py-2 rounded hover:bg-green-600"
            onClick={() => {
              alert('Logout berhasil!');
              router.push('/');
              setIsOpen(false);
            }}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
