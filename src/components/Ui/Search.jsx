import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react';
import { useRef } from 'react';
import { AiOutlineSearch } from "react-icons/ai";
import { AiOutlineClose } from "react-icons/ai";

const Search = () => {
    const [show, setShow] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setShow(false);
            }
        }
        if (show) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [show]);

    return (
        <div className='relative' ref={wrapperRef}>
            <button onClick={() => setShow(!show)} className='w-9 md:w-11 h-9 md:h-11 rounded-full bg-primary flex items-center justify-center scale-none shadow-none transition cursor-pointer hover:transition-shadow hover:transition-transform hover:shadow-md hover:scale-105'>
                {show === true ? <AiOutlineClose className='text-xl text-white' /> : <AiOutlineSearch className='text-xl text-white' />}
            </button>
            {
                show && <input type='text' className='fixed transition-all md:absolute right-0 md:right-12 left-0 md:left-auto z-20 top-[115px] md:top-0 bottom-0 mx-auto h-12 w-full md:w-3xs px-3 py-2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary bg-white border border-gray-400 rounded-lg' placeholder='Search...' />
            }
        </div>
    )
}

export default Search
