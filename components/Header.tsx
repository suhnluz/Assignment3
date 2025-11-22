'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <header className="bg-earth-800 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold hover:text-earth-200 transition-colors">
            Disease Prediction Platform
          </Link>
          <ul className="flex space-x-6">
            <li>
              <Link
                href="/"
                className={`hover:text-earth-200 transition-colors ${
                  isActive('/') ? 'text-earth-200 border-b-2 border-earth-200' : ''
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={`hover:text-earth-200 transition-colors ${
                  isActive('/about') ? 'text-earth-200 border-b-2 border-earth-200' : ''
                }`}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={`hover:text-earth-200 transition-colors ${
                  isActive('/contact') ? 'text-earth-200 border-b-2 border-earth-200' : ''
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}


