import React from 'react'
import { RiArrowUpDoubleLine } from "react-icons/ri"
import { CgCopyright } from "react-icons/cg";

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className='w-full px-6 sm:px-12 '>
    <div className='flex flex-row items-center justify-between text-xs sm:text-sm  w-full border-t border-gray-600 py-6 pb-12 '>
      <p className='flex items-center'><span><CgCopyright/></span>{currentYear} Arshad Murtaza Ahmed</p>
      <div className='hover-underline'>
        <button onClick={scrollToTop} className='flex items-center gap-2 '>Back to top <span className='flex items-center pt-1'><RiArrowUpDoubleLine  /></span></button>
      </div>
    </div>
    </footer>
  )
}

export default Footer