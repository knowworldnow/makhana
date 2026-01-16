'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary shadow-2xl' : 'bg-primary/95 backdrop-blur-sm shadow-lg'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 z-50" onClick={() => setIsOpen(false)}>
            <div className="text-gold text-2xl sm:text-3xl font-serif font-bold tracking-wide hover:scale-105 transition-transform duration-300">
              MAKHANA
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <Link href="/" className="text-white hover:text-gold transition-colors duration-300 font-medium text-sm xl:text-base whitespace-nowrap">
              Home
            </Link>
            <Link href="/chef" className="text-white hover:text-gold transition-colors duration-300 font-medium text-sm xl:text-base whitespace-nowrap">
              Chef's Table
            </Link>
            <Link href="/menu" className="text-white hover:text-gold transition-colors duration-300 font-medium text-sm xl:text-base whitespace-nowrap">
              Menu
            </Link>
            <Link href="/gallery" className="text-white hover:text-gold transition-colors duration-300 font-medium text-sm xl:text-base whitespace-nowrap">
              Gallery
            </Link>
            <Link href="/contact" className="bg-gold hover:bg-gold-dark text-primary px-4 xl:px-6 py-2 rounded-md transition-all duration-300 font-semibold text-sm xl:text-base hover:scale-105 whitespace-nowrap">
              Reserve Table
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white focus:outline-none z-50 p-2"
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation - Full Screen Overlay */}
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <div className="fixed inset-y-0 right-0 w-full sm:w-80 bg-primary lg:hidden shadow-2xl overflow-y-auto">
              <div className="flex flex-col space-y-6 p-8 pt-24">
                <Link 
                  href="/" 
                  className="text-white hover:text-gold transition-colors duration-300 font-medium text-lg py-2 border-b border-gold/20" 
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  href="/chef" 
                  className="text-white hover:text-gold transition-colors duration-300 font-medium text-lg py-2 border-b border-gold/20" 
                  onClick={() => setIsOpen(false)}
                >
                  Chef's Table
                </Link>
                <Link 
                  href="/menu" 
                  className="text-white hover:text-gold transition-colors duration-300 font-medium text-lg py-2 border-b border-gold/20" 
                  onClick={() => setIsOpen(false)}
                >
                  Menu
                </Link>
                <Link 
                  href="/gallery" 
                  className="text-white hover:text-gold transition-colors duration-300 font-medium text-lg py-2 border-b border-gold/20" 
                  onClick={() => setIsOpen(false)}
                >
                  Gallery
                </Link>
                <Link 
                  href="/contact" 
                  className="bg-gold hover:bg-gold-dark text-primary px-6 py-3 rounded-md transition-all duration-300 font-semibold text-center text-lg mt-4" 
                  onClick={() => setIsOpen(false)}
                >
                  Reserve Table
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}
