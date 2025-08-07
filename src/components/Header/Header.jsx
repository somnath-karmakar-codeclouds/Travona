import React from 'react'
import { useState } from 'react'
import Logo from '../../assets/images/logo.svg'
import Nav from '../Navbar/Nav'
import TopHeader from './TopHeader'
import { AiOutlineUser } from "react-icons/ai";
import { AiOutlineMenu } from "react-icons/ai";
import { AiOutlineClose } from "react-icons/ai";
import Search from '../Ui/Search';
import { Link } from 'react-router'

const Header = () => {
    const [toggle, setToggle] = useState(true)

    const ToggleClass = ()=>{
        setToggle(prev => !prev)
    }

    return (
        <>
            <TopHeader />
            <header className="header">
                <div className='max-w-container px-5 py-3 mx-auto flex justify-between items-center'>
                    <div className=''>
                        <Link to="/">
                            <img src={Logo} alt="Logo" className='w-[100px] md:w-auto' />
                        </Link>
                    </div>
                    <div className=''>
                        <Nav className={`fixed md:relative md:w-auto right-0 md:left-0 bg-primary transition-all p-4 md:p-0 top-[115px] md:top-0 bottom-0 z-10 md:bg-white ${toggle ? 'left-full' : 'block left-0'} `} />
                    </div>
                    <div className='flex gap-2 md:gap-4 items-center'>
                        <Search />
                        <a href='/' className='w-9 md:w-11 h-9 md:h-11 rounded-full bg-primary flex items-center justify-center scale-none shadow-none transition hover:transition-shadow hover:transition-transform hover:shadow-md hover:scale-105'>
                            <AiOutlineUser className='text-xl text-white' />
                        </a>
                        <a href='javascript:void(0)' onClick={ToggleClass} className='flex md:hidden w-9 md:w-11 h-9 md:h-11 rounded-full bg-primary items-center justify-center scale-none shadow-none transition hover:transition-shadow hover:transition-transform hover:shadow-md hover:scale-105'>
                            {toggle ? <AiOutlineMenu className='text-xl text-white' /> : <AiOutlineClose className='text-xl text-white' /> }
                        </a>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header
