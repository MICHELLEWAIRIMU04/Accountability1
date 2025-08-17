'use client'

import { useState } from 'react'
import { Menu, X, Target } from 'lucide-react'
import Link from 'next/link'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Target className="h-8 w-8 text-primary-500" />
              <span className="font-bold text-xl text-gray-900">
                Accountability 2.0
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-gray-700 hover:text-primary-500 transition-colors">
              Features
            </Link>
            <Link href="#dashboard" className="text-gray-700 hover:text-primary-500 transition-colors">
              Dashboard
            </Link>
            <Link href="#about" className="text-gray-700 hover:text-primary-500 transition-colors">
              About
            </Link>
            <button className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors">
              Get Started
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-500"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link href="#features" className="block px-3 py-2 text-gray-700 hover:text-primary-500">
                Features
              </Link>
              <Link href="#dashboard" className="block px-3 py-2 text-gray-700 hover:text-primary-500">
                Dashboard
              </Link>
              <Link href="#about" className="block px-3 py-2 text-gray-700 hover:text-primary-500">
                About
              </Link>
              <button className="w-full text-left px-3 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600">
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
