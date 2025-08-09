"use client";

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'  // ✅ Hook for current path

const Nav = () => {
  const logo = "/logo.png";
  const pathname = usePathname(); // 👈 current URL path

  return (
    <div className="relative flex items-center px-6 py-4 w-full">
      {/* Left aligned logo */}
      <div className="absolute left-6">
        <Image src={logo} width={50} height={50} alt="logo" />
      </div>

      {/* Centered menu */}
      <ul className="flex gap-7 mx-auto">
        <li className={pathname === "/" ? "text-cyan-600 font-bold" : ""}>
          <Link href="/">Home</Link>
        </li>
        <li className={pathname === "/about" ? "text-blue-500 font-bold" : ""}>
          <Link href="/about">About</Link>
        </li>
        <li className={pathname === "/product" ? "text-blue-500 font-bold" : ""}>
          <Link href="/product">Product</Link>
        </li>
        <li className={pathname === "/contact" ? "text-blue-500 font-bold" : ""}>
          <Link href="/contact">Contact</Link>
        </li>
          <li className={pathname === "/profile" ? "text-blue-500 font-bold" : ""}>
          <Link href="/profile">Profile</Link>
        </li>
      </ul>
    </div>
  );
};

export default Nav;
