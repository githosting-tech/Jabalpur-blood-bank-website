
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Droplet,
  Home,
  Info,
  Users,
  Activity,
  Mail,
  UserRound,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "About Us", href: "/about", icon: Info },
    { name: "Services", href: "/services", icon: Droplet },
    { name: "Donors", href: "/donors", icon: Users },
    { name: "Reports", href: "/reports", icon: Activity },
    { name: "Contact Us", href: "/contact", icon: Mail },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-lg">

      <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-3 md:px-8 lg:px-12">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-3">

          <div className="relative flex h-12 w-12 items-center justify-center rounded-[50%_50%_50%_50%/70%_70%_30%_30%] bg-gradient-to-br from-red-400 to-red-700 text-white shadow-lg shadow-red-200">
            <Droplet size={30} fill="white" />
            <span className="absolute text-xl font-black">+</span>
          </div>

          <div>
            <h1 className="text-xl font-extrabold leading-6 tracking-tight text-red-600 md:text-2xl">
              Blood Bank
            </h1>
            <p className="mt-1 text-[10px] font-medium tracking-wide text-slate-500 md:text-xs">
              Donate Blood... Save Lives.
            </p>
          </div>

        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 xl:flex">

          {navLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  index === 0
                    ? "bg-gradient-to-r from-red-500 to-red-700 text-white shadow-md shadow-red-200"
                    : "text-slate-600 hover:bg-red-50 hover:text-red-600"
                }`}
              >
                <Icon size={17} />
                {item.name}

                {item.name === "Services" && (
                  <ChevronDown size={14} />
                )}
              </Link>
            );
          })}

        </div>

        {/* Login Button */}
        <div className="hidden xl:block">
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-red-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <UserRound size={18} />
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="rounded-xl bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100 xl:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenu}
        >
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <div className="absolute left-0 top-full w-full border-t border-slate-100 bg-white p-4 shadow-xl xl:hidden">

          <div className="flex flex-col gap-1">

            {navLinks.map((item, index) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    index === 0
                      ? "bg-red-50 text-red-600"
                      : "text-slate-600 hover:bg-red-50 hover:text-red-600"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </Link>
              );
            })}

            <div className="my-2 border-t border-slate-100" />

            <Link
              href="/login"
              onClick={() => setMobileMenu(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-red-700 px-5 py-3 font-bold text-white"
            >
              <UserRound size={18} />
              Login
            </Link>

          </div>
        </div>
      )}

    </header>
  );
};

export default Navbar;

