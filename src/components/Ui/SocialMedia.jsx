import React from 'react'
import { BsTwitterX } from "react-icons/bs";
import { AiFillFacebook } from "react-icons/ai";
import { AiFillInstagram } from "react-icons/ai";
import { AiFillPinterest } from "react-icons/ai";

const SocialMedia = () => {
  return (
    <div className='flex gap-5 items-center'>
        <a href='https://www.facebook.com' target='_blank' className='hover:text-primary transition-colors duration-300' title='Facebook' rel='noopener noreferrer'>
            <AiFillFacebook className='text-lg' />
        </a>
        <a href='https://www.twitter.com' target='_blank' className='hover:text-primary transition-colors duration-300' title='Twitter' rel='noopener noreferrer'>
            <BsTwitterX className='text-base' />
        </a>
        <a href='https://www.instagram.com' target='_blank' className='hover:text-primary transition-colors duration-300' title='Instagram' rel='noopener noreferrer'>
            <AiFillInstagram className='text-lg' />
        </a>
        <a href='https://www.linkedin.com' target='_blank' className='hover:text-primary transition-colors duration-300' title='Pininterest' rel='noopener noreferrer'>
            <AiFillPinterest className='text-lg' />
        </a>
    </div>
  )
}

export default SocialMedia
