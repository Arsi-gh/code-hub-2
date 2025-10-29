"use client"
import { categories } from '@/data/categories'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

export default function Sidebar() {

  const path = usePathname()

  return (
    <section className='min-w-60 border-r border-zinc-800'>
      <ul className='flex flex-col gap-2'>
        <h4 className='px-3 py-5 text-xl font-bold border-b border-zinc-800'>Code hub</h4>
        {categories.map(category => <li  key={category.id} className={`flex transition-all py-1 px-3 hover:pl-6 text-sm ${path.match(category.category) && 'pl-6'}`}><Link className='font-semibold w-full' href={category.category}>{category.text}</Link></li>)}
      </ul>
    </section>
  )
}
