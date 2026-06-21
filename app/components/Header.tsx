"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Header = () => {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-2xl flex justify-between items-center px-6 h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-emerald-500 p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <Image
                src="/Logo.svg"
                alt="The Zoo Logo"
                width={32}
                height={32}
                className="invert"
              />
            </div>
            <span className="font-black text-xl tracking-tighter text-slate-800">
              THE <span className="text-emerald-600">ZOO</span>
            </span>
          </Link>

          <ul className="flex items-center gap-1 md:gap-4">
            <li>
              <Link
                href="/"
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  isActive("/")
                    ? "bg-emerald-500 text-white shadow-md"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-600"
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/animals"
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  isActive("/animals")
                    ? "bg-emerald-500 text-white shadow-md"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-600"
                }`}
              >
                Animals
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};
