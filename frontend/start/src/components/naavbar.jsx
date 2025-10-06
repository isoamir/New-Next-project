"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import SpinnerMini from "@/ui/SpinnerMini";
import { User, Home, BookOpen, Info, Phone } from "lucide-react";

function Navbar() {
  const { user, isAuthenticated, loading } = useAuth();

  return (
    <nav className="bg-white text-black py-4 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-indigo-400 hover:text-indigo-300 transition"
        >
          isoAmir<span className="text-gray-600">Dev</span>
        </Link>

        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li>
            <Link
              href="/"
              className="flex items-center gap-1 hover:text-indigo-400 transition"
            >
              <Home size={16} />
              خانه
            </Link>
          </li>
          <li>
            <Link
              href="/blogs"
              className="flex items-center gap-1 hover:text-indigo-400 transition"
            >
              <BookOpen size={16} />
              بلاگ
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="flex items-center gap-1 hover:text-indigo-400 transition"
            >
              <Info size={16} />
              درباره ما
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="flex items-center gap-1 hover:text-indigo-400 transition"
            >
              <Phone size={16} />
              تماس با ما
            </Link>
          </li>
        </ul>

        {/* وضعیت کاربر */}
        <div className="flex items-center gap-3">
          {loading ? (
            <SpinnerMini />
          ) : isAuthenticated && user ? (
            <Link
              href="/profile"
              className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-white text-sm font-semibold transition"
            >
              <User size={16} />
              پروفایل
            </Link>
          ) : (
            <>
              <Link
                href="/signin"
                className="border border-indigo-500 text-indigo-400 hover:bg-indigo-600 hover:text-white px-4 py-2 rounded-lg font-semibold text-sm transition"
              >
                ورود
              </Link>
              <Link
                href="/signup"
                className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg text-white font-semibold text-sm transition"
              >
                ثبت‌نام
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;