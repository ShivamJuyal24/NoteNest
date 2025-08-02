'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Menu, X, Zap, Shield, Users, ChevronRight } from 'lucide-react'

// Components
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { ModeToggle } from './mode-toggle'

// Constants
const NAVIGATION_ITEMS = [
  { name: 'Product', href: '/product' },
  { name: 'Solutions', href: '/solutions' },
  { name: 'Resources', href: '/resources' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Contact', href: '/contact' },
] as const

const TRUST_INDICATORS = [
  { icon: Shield, label: 'Enterprise Security' },
  { icon: Users, label: 'Team Collaboration' },
  { icon: Zap, label: 'Real-time Sync' },
] as const

export default function ProfessionalHeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(prev => !prev)

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 via-white to-neutral-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950">
      {/* Header */}
      <header className="sticky top-0 z-50">
        <nav
          aria-label="Main navigation"
          className="fixed z-20 w-full border-b border-neutral-200/60 bg-white/95 backdrop-blur-xl transition-all dark:border-neutral-800/60 dark:bg-neutral-950/95"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-center justify-between py-4">
              <div className="flex items-center">
               <Link 
  href="/" 
  aria-label="Home" 
  className="group flex items-center space-x-3 rounded-xl px-4 py-3 transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:hover:from-blue-950/30 dark:hover:to-indigo-950/30"
>
  <div className="relative">
    <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 blur-sm transition-opacity duration-200 group-hover:opacity-30" />
    <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg transition-transform duration-200 group-hover:scale-105">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="h-5 w-5 text-white"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L7.5 19.125H4.5v-3L16.862 4.487z"
        />
      </svg>
    </div>
  </div>
  
  <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-xl font-bold tracking-tight text-transparent transition-all duration-200 group-hover:from-blue-600 group-hover:to-indigo-600 dark:from-white dark:to-slate-200 dark:group-hover:from-blue-400 dark:group-hover:to-indigo-400">
    NoteNest
  </span>
</Link>

              </div>
              
              {/* Desktop Navigation */}
              <div className="hidden lg:flex lg:items-center lg:space-x-8">
                <ul className="flex items-center space-x-8">
                  {NAVIGATION_ITEMS.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-md px-3 py-2 dark:text-neutral-300 dark:hover:text-neutral-100"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Desktop Actions */}
              <div className="hidden lg:flex lg:items-center lg:space-x-4">
                <ModeToggle />
                <Button 
                  asChild 
                  variant="ghost" 
                  size="sm" 
                  className="text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                >
                  <Link href="/login">Sign In</Link>
                </Button>
                <Button 
                  asChild 
                  size="sm" 
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                >
                  <Link href="/signup">Get Started</Link>
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMenuOpen}
                className="relative z-20 rounded-lg p-2 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 lg:hidden dark:hover:bg-neutral-800"
              >
                <Menu 
                  className={`size-6 transition-all duration-200 ${isMenuOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`} 
                />
                <X 
                  className={`absolute inset-2 size-6 transition-all duration-200 ${isMenuOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} 
                />
              </button>
            </div>

            {/* Mobile Menu */}
            <div 
              className={`${isMenuOpen ? 'block' : 'hidden'} border-t border-neutral-200 bg-white pb-6 lg:hidden dark:border-neutral-800 dark:bg-neutral-950`}
            >
              <div className="px-6 pt-6">
                <ul className="space-y-4">
                  {NAVIGATION_ITEMS.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="block rounded-lg px-3 py-2 text-base font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6 flex flex-col space-y-3">
                  <Button asChild variant="outline" className="justify-center">
                    <Link href="/login">Sign In</Link>
                  </Button>
                  <Button asChild className="justify-center bg-blue-600 hover:bg-blue-700">
                    <Link href="/signup">Get Started</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main>
        <section className="relative overflow-hidden">
          {/* Background Elements */}
          <div 
            aria-hidden="true" 
            className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"
          />
          <div 
            aria-hidden="true" 
            className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-400 opacity-20 blur-[100px]"
          />
          
          <div className="relative px-6 pt-32 pb-16">
            <div className="mx-auto max-w-4xl text-center">
              {/* Announcement Badge */}
              <Link
                href="/product"
                className="group inline-flex items-center gap-3 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition-all hover:border-blue-300 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900"
              >
                <span className="flex items-center gap-1">
                  <Zap className="size-4" />
                  New AI-Powered Features
                </span>
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              {/* Main Headline */}
              <h1 className="mt-8 text-balance text-5xl font-bold leading-tight tracking-tight text-neutral-900 md:text-6xl xl:text-7xl dark:text-white">
                The Future of
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Note-Taking</span>
              </h1>
              
              {/* Subheadline */}
              <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-neutral-600 dark:text-neutral-400">
                Streamline your workflow with intelligent note organization, real-time collaboration, and enterprise-grade security. Trusted by teams at leading companies worldwide.
              </p>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Button 
                  size="lg" 
                  asChild 
                  className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
                >
                  <Link href="/signup" className="gap-2">
                    <span>Sign Up</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  asChild 
                  className="h-12 px-8 border-neutral-300 hover:bg-neutral-50 dark:border-neutral-700 dark:hover:bg-neutral-800"
                >
                  <Link href="/dashnoard">Dashboard</Link>
                </Button>
              </div>

              {/* Trust Indicators */}
              {/* <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-neutral-600 dark:text-neutral-400">
                {TRUST_INDICATORS.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2">
                    <Icon className="size-4 text-blue-600 dark:text-blue-400" />
                    <span>{label}</span>
                  </div>
                ))}
              </div> */}
            </div>

            {/* Product Screenshot */}
            <div className="relative mt-20">
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-gradient-to-b from-transparent from-40% via-transparent to-white dark:to-neutral-950"
              />
              <div className="relative mx-auto max-w-6xl">
                <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900">
                  <div className="flex items-center gap-2 border-b border-neutral-200 px-6 py-4 dark:border-neutral-800">
                    <div className="flex gap-2">
                      <div className="size-3 rounded-full bg-red-400" />
                      <div className="size-3 rounded-full bg-yellow-400" />
                      <div className="size-3 rounded-full bg-green-400" />
                    </div>
                    <div className="ml-4 flex-1 rounded-md bg-neutral-100 px-3 py-1 text-sm text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                      notes.company.com
                    </div>
                  </div>
                  
                  <Image
                    className="hidden w-full dark:block"
                    src="/screenshots/notes-app-dark.png"
                    alt="Professional notes application interface showing advanced organization features, real-time collaboration tools, and enterprise dashboard"
                    width={1200}
                    height={800}
                    priority
                  />
                  <Image
                    className="w-full dark:hidden"
                    src="/screenshots/notes-app-light.png"
                    alt="Clean and modern notes application interface with intuitive design, smart categorization, and team collaboration features"
                    width={1200}
                    height={800}
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}