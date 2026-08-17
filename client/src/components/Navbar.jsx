import {useState, useEffect} from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi' 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div>
        <header className='flex  items-center justify-between  pt-6 '>
           <div className='pl-6 md:pl-12'> <h1 className='  font-bold  hover-underline  '>Arshad Murtaza Ahmed</h1></div>
            <div className='pr-6 md:pr-12 hidden md:flex gap-4  '>
                <a href='#projects' className='hover-underline'>Projects</a>
                <a href='#about' className='hover-underline'>About</a>
                <a href='#contact' className='hover-underline'>Contact</a>
            </div>

        {/* Mobile Top Bar with Hamburger Trigger */}

            <div className='pr-6 md:hidden'>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="text-neutral-200 hover:text-green focus:outline-none"
                  aria-label="Toggle Menu"
                >
                  {isOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
                </button>

            </div>
        </header>
        {/* Backdrop overlay for mobile menu */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/60 z-40 transition-opacity"
        />
      )}

      {/* Mobile menu panel — only exists when menu is open */}
      {isOpen && (
        <div className='md:hidden fixed top-0 right-0 h-full w-2/3 bg-gray-950 z-50 flex flex-col gap-6 p-8 pt-20'>
          <a href='#projects' onClick={() => setIsOpen(false)} className='hover-underline'>Projects</a>
          <a href='#about' onClick={() => setIsOpen(false)} className='hover-underline'>About</a>
          <a href='#contact' onClick={() => setIsOpen(false)} className='hover-underline'>Contact</a>
        </div>
      )}

    </div>
  )
}

export default Navbar