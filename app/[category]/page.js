import CodeWrapper from '@/components/codeWrapper'
import Title from '@/components/title'
import { codes } from '@/data/data'
import React from 'react'

export default async function Page({ params }) {

  const { category } = await params

  const selectedCategory = codes.find(code => code.category == category)

  return (
    <main className='w-full p-3 pb-12 space-y-3'>
      {selectedCategory && selectedCategory.codes.map(item => {
        return (
          <div className='flex flex-col gap-3 mb-3' key={item.id}>
            <Title {...item}/>
            <CodeWrapper {...item} />
          </div>
        )
      })}
    </main>
  )
}