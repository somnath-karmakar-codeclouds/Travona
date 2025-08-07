import React from 'react'
import Heading from '../Ui/Heading'
import { motion } from 'framer-motion'
import SwiperSlider from '../Ui/SwiperSlider'
import Person1 from '../../assets/images/person-1.jpg'
import Person2 from '../../assets/images/person-2.jpg'
import Person3 from '../../assets/images/person-3.jpg'
import Plane from '../../assets/images/plane.png'
import { div } from 'framer-motion/client'


const slides = [
  (
    <div className='flex items-start md:items-center justify-center gap-10 w-full max-w-4xl mx-auto flex-col md:flex-row'>
      <img src={Person1} alt='person-1' className='rounded-full rounded-tr-none mx-auto' />
      <div>
        <p className='text-center md:text-left'>"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English."</p>
        <Heading className="text-primary mt-10 text-center md:text-left" level={4}>John Doe</Heading>
        <p className='text-center md:text-left'>Businessman</p>
      </div>
    </div>
  ),
  (
    <div className='flex items-start md:items-center justify-center gap-10 w-full max-w-4xl mx-auto flex-col md:flex-row'>
      <img src={Person2} alt='person-2' className='rounded-full rounded-tr-none mx-auto' />
      <div>
        <p className='text-center md:text-left'>"Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage."</p>
        <Heading className="text-primary mt-10 text-center md:text-left" level={4}>Seli Hill</Heading>
        <p className='text-center md:text-left'>Businessman</p>
      </div>
    </div>
  ),
  (
    <div className='flex items-start md:items-center justify-center gap-10 w-full max-w-4xl mx-auto flex-col md:flex-row'>
      <img src={Person3} alt='person-3' className='rounded-full rounded-tr-none mx-auto' />
      <div>
        <p className='text-center md:text-left'>"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable."</p>
        <Heading className="text-primary mt-10 text-center md:text-left" level={4}>Andrew</Heading>
        <p className='text-center md:text-left'>Businessman</p>
      </div>
    </div>
  ),
]

const Testimonial = () => {
  return (
    <div className='relative'>
      <div className='max-w-container mx-auto px-5 py-5 md:py-10 lg:py-15'>
        <motion.p initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn" }} viewport={{ margin: "-200px", once: true }} className='text-xl text-dark font-great-vibes mb-2 text-center'>What Client Says</motion.p>
        <motion.div initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 0.5 }} viewport={{ margin: "-200px", once: true }}><Heading className="mb-3 xl:mb-5 2xl:mb-10 text-center" level={2}>Testimonial</Heading></motion.div>
        <SwiperSlider showNavigation={true} pagination={false} slides={slides} autoplay={true} />
        <motion.img animate={{ y: [0, -30, 0] }} transition={{ duration: 3, repeatType: "loop", repeat: 5000, ease: "easeInOut", }} src={Plane} alt="Plane" className='absolute right-0 top-0 hidden lg:block' width={316} />
      </div>
    </div>
  )
}

export default Testimonial
