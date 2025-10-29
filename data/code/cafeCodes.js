const menuItem = `import { toPersianNumbers } from '@/utilities/toPersianNumbers'
import Image from 'next/image'
import React from 'react'

export default function MenuItem({img , name , desc , price , options}) {
  return (
    <figure className='p-2 border border-zinc-200 rounded-xl flex gap-3 relative overflow-hidden'>
        <ImageHolder img={img} name={name}/>
        <figcaption className='flex-1 flex flex-col gap-1'>
            <span className='flex justify-between items-center'>
                <p className='text-neutral-800 max-sm:text-sm flex items-center gap-1'><span className='size-2.5 bg-red-800'></span>{name}</p>
                {price && <b className='sm:text-lg text-red-800'>{toPersianNumbers(price)}</b>}
            </span>
            <p className='text-sm text text-neutral-600 max-sm:text-xs h-full'>{desc}</p>
            {options && (
                <div className='w-full mt-2 space-y-1 text-sm'>
                    {options.map(opt => <div key={opt.id}  className='flex gap-2 items-center'><p>{opt.key}</p><span className='flex-1 border-t border-zinc-200 border-dashed'></span><b className='sm:text-base text-red-800'>{toPersianNumbers(opt.value)}</b></div>)}
                </div>
            )}
        </figcaption>
    </figure>
  )
}

const ImageHolder = ({img , name}) => {
    if (img) {
        return (
            <Image className='border-2 border-red-900/10 rounded-xl size-32 max-sm:size-28 shadow-xl shadow-red-950/15' width={500} height={500} src={img} alt={name+"pic"}/>
        )
    } else {
        return (
            <div className='border-2 border-red-900/10 rounded-xl size-32 max-sm:size-28 grid place-content-center shadow-xl shadow-red-950/15'>
                <Image className='w-13 max-sm:w-11' width={500} height={500} src="/images/logo-no-bg.png" alt='cafe-logo'/>
            </div>
        )
    }

}`

const categoryBtn = `<button onClick={() => handleScroll("id")} className='cursor-pointer bg-zinc-50 shadow-md border border-zinc-200 min-w-fit p-2 rounded-lg flex gap-2 items-center text-sm'><icon className="text-zinc-300 sm:text-2xl text-xl"/><p>{Text}</p></button>`

const categoryFnOne = `document.getElementById("id").scrollIntoView()`

const categoryFnTwo = "router.push(`/menu#${id}`);"

const categoryNav = `import { TbArrowBackUp } from "react-icons/tb";
import { PiSquaresFour } from "react-icons/pi";
import { IoSearch } from "react-icons/io5";

export default function CategoryNav() {

  const { setDisplaySearch } = useModals()

  return (
    <nav className='py-3 space-y-2 items-center sticky top-2 right-0 transition-all duration-300 rounded-xl shadow-lg bg-slate-50/90 border border-zinc-200 backdrop-blur-2xl z-40'>
      <div className='px-3 pb-2 flex gap-1.5 items-center text-2xl'>
        <Link href="/">
          <TbArrowBackUp className='-scale-x-100'/>
        </Link>
        <span className='flex-1'></span>
        <button onClick={() => setDisplaySearch(true)}>
          <IoSearch/>
        </button>
        <span className='w-[1px] h-5 mx-2 bg-zinc-400/80'></span>
        <button>
          <PiSquaresFour/>
        </button>
      </div>
      <div className="scroll-style px-3 gap-2 items-start pt-2">
        {icons}
      </div>
    </nav>
  )
}`

const datas = [
  {isTitle : false , idTag : "" , title : "Category Nav" , code : categoryNav , desc : "The type that has been used in caferab.ir"},
  {isTitle : false , idTag : "" , title : "Category button" , code : categoryBtn , desc : "Can use 2 diffrent functions to scroll"},
  {isTitle : false , idTag : "" , title : "Category button function one" , code : categoryFnOne},
  {isTitle : false , idTag : "" , title : "Category button function two" , code : categoryFnTwo},
  {isTitle : false , idTag : "" , title : "Menu Item" , code : menuItem},
]

export const cafeCodes = datas.map(props => {
  return {id : crypto.randomUUID() , ...props}
})