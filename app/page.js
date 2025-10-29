import CodeWrapper from '@/components/codeWrapper'
import Title from '@/components/title'
import { categories } from '@/data/categories'
import { codes } from '@/data/data'
import Link from 'next/link'
import React from 'react'


export default function Home() {
  return (
    <main className='w-full p-3 grid gap-3 grid-cols-5'>
      {/* {categories.map(category => <Link className='h-fit rounded-xl border border-zinc-800 p-5 bg-white/10 text-zinc-200 font-semibold' href={category.category} key={category.id}>{category.text}</Link>)} */}
    </main>
  )
}
