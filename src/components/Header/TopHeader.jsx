import React, { useState } from 'react'
import { FiMail } from "react-icons/fi";
import { FiPhone } from "react-icons/fi";
import SocialMedia from '../Ui/SocialMedia';

const TopHeader = () => {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState('English')

  const options = ['English', 'Spanish', 'French']

  const handleSelect = (option) => {
    setSelected(option)
    setOpen(false)
  }

  return (
    <div className='bg-dark text-white'>
        <div className="max-w-container px-5 mx-auto flex items-center justify-between">
            <div className='flex gap-2 md:gap-3 items-center'>
                <div className='my-2 flex items-center'>
                    <div className='w-7 h-7 rounded-full bg-primary flex items-center justify-center p-1.5'>
                        <FiMail className='text-base'/>
                    </div>
                    <a href='mailto:info@travona.com' className='text-white text-xs ml-2'><span className='hidden md:inline-block'>info@travona.com</span></a>
                </div>
                <div className='my-2 flex items-center'>
                    <div className='w-7 h-7 rounded-full bg-primary flex items-center justify-center p-1.5'>
                        <FiPhone className='text-base' />
                    </div>
                    <a href='tel:03323456789' className='text-white text-xs ml-2'><span className='hidden md:inline-block'>033 2345 6789</span></a>
                </div>
            </div>
            <div className='flex items-center gap-5'>
                <div className="hidden md:block">
                    <SocialMedia />
                </div>
                <div className="relative h-full">
                  <button
                    className="bg-primary text-white text-xs px-5 py-1 h-12 flex items-center font-bold"
                    onClick={() => setOpen(!open)}
                  >
                    {selected}
                    <svg className="ml-2 w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {open && (
                    <ul className="absolute right-0 mt-1 bg-white text-dark rounded shadow z-10 min-w-[100px]">
                      {options.map(option => (
                        <li
                          key={option}
                          className="px-4 py-2 text-xs hover:bg-primary hover:text-white cursor-pointer"
                          onClick={() => handleSelect(option)}
                        >
                          {option}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
            </div>   
        </div>
    </div>
  )
}

export default TopHeader
