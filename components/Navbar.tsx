"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const Navbar = () => {
  const pathname = usePathname()

  return (
    <nav className='flex justify-between items-center w-full max-w-[1200px] mx-auto py-10'>
      <Link href='/' className='text-2xl'>VERSHINA <b className='text-[#C6FF2E]'>FC</b></Link>

      <div className='flex gap-10'>
        <Link href='/' className={pathname === '/' ? 'text-[#C6FF2E]' : 'text-[#96A69C]'}>Главная</Link>
        <Link href='/matches' className={pathname === '/matches' ? 'text-[#C6FF2E]' : 'text-[#96A69C]'}>Матчи</Link>
        <Link href='/team' className={pathname === '/team' ? 'text-[#C6FF2E]' : 'text-[#96A69C]'}>Команда</Link>
      </div>

      <button className='bg-[#C6FF2E] px-6 py-3 rounded-full text-black font-semibold'>Купить билет</button>
    </nav>
  )
}

export default Navbar