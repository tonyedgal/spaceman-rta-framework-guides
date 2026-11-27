'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

import spaceman from '@/assets/Spaceman.webp'

const navItems = [
  { name: 'Components', path: '/' },
  { name: 'Hook', path: '/hook' },
  { name: 'Cards', path: '/cards' },
]

export default function NavBar(): React.JSX.Element {
  const pathName = (usePathname() || '/').replace(/(.)\/$/, '$1')

  const [hoveredPath, setHoveredPath] = useState<string | null>(pathName)

  return (
    <div className='border-border fixed top-6 left-1/2 z-50 mx-auto flex w-fit -translate-x-1/2 transform items-center rounded-xs border bg-transparent p-1 shadow-sm backdrop-blur-md sm:top-8'>
      <nav
        aria-label='Guide pages'
        className='relative z-100 mx-auto flex items-center justify-between rounded-lg'
      >
        <Link href='/' className='shrink-0 px-1'>
          <Image
            src={spaceman}
            alt='Spaceman'
            height={32}
            width={32}
            className='mr-1 rounded-full'
          />
        </Link>
        {navItems.map((item) => {
          const active = pathName === item.path

          return (
            <Link
              key={item.path}
              className={`text-muted-foreground relative shrink rounded-none px-3 py-3 text-xs leading-[14px] whitespace-nowrap no-underline duration-300 ease-in-out sm:px-5 lg:text-sm ${
                active ? 'text-foreground font-semibold' : ''
              }`}
              href={item.path}
              aria-current={active ? 'page' : undefined}
              onMouseOver={() => {
                setHoveredPath(item.path)
              }}
              onMouseLeave={() => {
                setHoveredPath(pathName)
              }}
            >
              <span>{item.name}</span>
              {item.path === hoveredPath && (
                <motion.div
                  className='bg-muted absolute bottom-0 left-0 -z-10 h-full w-full rounded-none mix-blend-difference'
                  layoutId='navbar'
                  aria-hidden='true'
                  transition={{ bounce: 0, duration: 0.3 }}
                />
              )}
              {active && (
                <motion.div
                  className='absolute right-0 bottom-[-6px] left-0 flex w-full items-center justify-center rounded-full px-2'
                  transition={{ duration: 0.5 }}
                  layoutId='pill'
                >
                  <div className='border-accent bg-accent h-[2px] w-full border' />
                </motion.div>
              )}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
