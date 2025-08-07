import React from 'react'
import footerBG from '../../assets/images/footer-bg.png'
import Logo from '../../assets/images/logo.svg'
import SocialMedia from '../Ui/SocialMedia'
import Heading from '../Ui/Heading'
import { Link } from 'react-router'
import { FaAngleRight } from "react-icons/fa6";
import Button from '../Ui/Button'
import Image1 from '../../assets/images/image-1.jpg'
import Image2 from '../../assets/images/image-2.jpg'
import Image3 from '../../assets/images/image-3.jpg'
import Image4 from '../../assets/images/image-4.jpg'
import Image5 from '../../assets/images/image-5.jpg'
import Image6 from '../../assets/images/image-6.jpg'


const Footer = () => {
  return (
    <div className='bg-dark py-6 xl:py-10 2xl:py-15 bg-cover' style={{ backgroundImage: `url(${footerBG})` }}>
      <div className='max-w-container mx-auto px-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10'>
        <div className='text-white'>
          <Link to="/">
            <img src={Logo} alt='Logo' />
          </Link>
          <p className='text-white my-4 lg:my-8 text-sm lg:text-base'>Curabitur aliquet quam id dui bandit posuere blandit. Vivamfdsus magna justo blandit aliquet.</p>
          <SocialMedia />
        </div>
        <div>
          <Heading level={4} className='text-white mb-4 lg:mb-12 relative pb-4 before:content-[""] before:absolute before:w-[100px] before:h-[4px] before:bg-primary before:bottom-0 before:left-0'>Useful Links</Heading>
          <ul className='text-white space-y-2 lg:space-y-2'>
            <li className='flex gap-3 items-center hover:text-primary transition-colors duration-300 text-sm lg:text-base'><FaAngleRight /><Link to="/" href='/'>Home</Link></li>
            <li className='flex gap-3 items-center hover:text-primary transition-colors duration-300 text-sm lg:text-base'><FaAngleRight /><Link to="#" href='/'>About</Link></li>
            <li className='flex gap-3 items-center hover:text-primary transition-colors duration-300 text-sm lg:text-base'><FaAngleRight /><Link to="/destination" href='/'>Destination</Link></li>
            <li className='flex gap-3 items-center hover:text-primary transition-colors duration-300 text-sm lg:text-base'><FaAngleRight /><Link to="#" href='/'>Blogs</Link></li>
            <li className='flex gap-3 items-center hover:text-primary transition-colors duration-300 text-sm lg:text-base'><FaAngleRight /><Link to="#" href='/'>Faq</Link></li>
          </ul>
        </div>
        <div>
          <Heading level={4} className='text-white mb-4 lg:mb-12 relative pb-4 before:content-[""] before:absolute before:w-[100px] before:h-[4px] before:bg-primary before:bottom-0 before:left-0'>Our Instagram</Heading>
          <div className='grid grid-cols-3 gap-3'>
            <img src={Image1} className='rounded-md w-full' alt="" />
            <img src={Image2} className='rounded-md w-full' alt="" />
            <img src={Image3} className='rounded-md w-full' alt="" />
            <img src={Image4} className='rounded-md w-full' alt="" />
            <img src={Image5} className='rounded-md w-full' alt="" />
            <img src={Image6} className='rounded-md w-full' alt="" />
          </div>
        </div>
        <div>
          <Heading level={4} className='text-white mb-4 lg:mb-12 relative pb-4 before:content-[""] before:absolute before:w-[100px] before:h-[4px] before:bg-primary before:bottom-0 before:left-0'>Subscribe Now</Heading>
          <p className='text-white mb-4 text-sm lg:text-base'>Subscribe Our Newsletter For Getting Quick Updates</p>
          <form action="">
              <input type="email" placeholder='Enter Your Email' className='w-full px-4 py-2 rounded-md outline-none border border-white text-white placeholder:text-white/50 text-sm lg:text-base' />
              <Button className='mt-4'>Subscribe</Button>
          </form>
        </div>
      </div>
      <div className='max-w-container mx-auto px-5 pt-6 xl:pt-10 2xl:pt-15 mt-6 xl:mt-10 2xl:mt-15 border-t border-gray-500'>
        <div className='flex justify-between flex-wrap gap-5'>
          <p className='text-sm lg:text-base text-white'>Copyright <span className='text-primary'>@Travona</span>. All Rights Reserved by Somnath</p>
          <div className='flex divide-x-1 border-white'>
            <Link to="#" className='text-white px-3 text-sm lg:text-base hover:text-primary transition-colors duration-300'>Terms & Conditions</Link>
            <Link to="#" className='text-white px-3 text-sm lg:text-base hover:text-primary transition-colors duration-300'>Privacy Policy</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
