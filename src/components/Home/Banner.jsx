import React from 'react'
import SwiperSlider from '../Ui/SwiperSlider'
import BannerBG from '../../assets/images/Home_banner.jpg'
import Heading from '../Ui/Heading'
import Image1 from '../../assets/images/b-img-1.jpg'
import Image2 from '../../assets/images/b-img-2.jpg'
import Image3 from '../../assets/images/b-img-3.jpg'
import Image4 from '../../assets/images/b-img-4.jpg'
import Image5 from '../../assets/images/b-img-5.jpg'
import Image6 from '../../assets/images/b-img-6.jpg'
import Button from '../Ui/Button'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router'
import { useLocation } from 'react-router'





const Banner = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const onDiscover = () => {
    navigate('/destination')
  }

  const slides = [
  (
    <div className="flex items-center justify-between gap-5 lg:gap-20 flex-col lg:flex-row pb-1.5">
      <div className="w-full xl:w-1/2 pl-0 lg:pl-30 text-center lg:text-left">
        <p className='text-xl text-dark font-great-vibes mb-2'>Let's Go Now</p>
        <Heading className="mb-3" level={1}>Explore World And Find The Beauty</Heading>
        <p className='text-sm mb-4 md:text-base text-dark'>Cras ultricies ligula sed magna dictum porta. Vivamus magna justo, lacinia eget	consectetur sed, convallis at tellus. Quisque velit nisi, pretium ut lacignia convallis at tellus.</p>
        <Button onClick={onDiscover}>Discover Now!</Button>
      </div>
      <div className='relative w-full xl:w-1/2 flex justify-center lg:justify-end items-center'>
        <img src={Image2} alt="Banner Image" className='aspect-2/3 max-h-[310px] sm:max-h-[400] md:max-h-[500px] lg:max-h-[400px] xl:max-h-[500px] 2xl:max-h-[600px] rounded-full border-10 border-white shadow-md relative transition-all duration-300 ease-in-out' />
        <img src={Image4} alt="Banner Image" className='aspect-2/3 max-h-[210px] sm:max-h-[280] md:max-h-[380px] lg:max-h-[280px] xl:max-h-[380px] 2xl:max-h-[450px] rounded-full border-10 border-white shadow-md transition-all duration-300 ease-in-out relative z-1 -ml-15' />
      </div>
    </div>
  ),
  (
    <div className="flex items-center justify-between gap-5 lg:gap-20 flex-col lg:flex-row pb-1.5">
      <div className="w-full xl:w-1/2 pl-0 lg:pl-30 text-center lg:text-left">
        <p className='text-xl text-dark font-great-vibes mb-2'>Discover Now</p>
        <Heading className="mb-3" level={1}>Explore Earth And Like The Supreme</Heading>
        <p className='text-sm mb-4 md:text-base text-dark'>Aliquam eget posuere velit, eu dictum augue. In odio erat, tristique vitae sagittis vitae, luctus fringilla est. Donec ut libero aliquam, lacinia felis quis, efficitur enim.</p>
        <Button onClick={onDiscover}>Discover Now!</Button>
      </div>
      <div className='relative w-full xl:w-1/2 flex justify-center lg:justify-end items-center'>
        <img src={Image3} alt="Banner Image" className='aspect-2/3 max-h-[310px] sm:max-h-[400] md:max-h-[500px] lg:max-h-[400px] xl:max-h-[500px] 2xl:max-h-[600px] rounded-full border-10 border-white shadow-md relative transition-all duration-300 ease-in-out' />
        <img src={Image5} alt="Banner Image" className='aspect-2/3 max-h-[210px] sm:max-h-[280] md:max-h-[380px] lg:max-h-[280px] xl:max-h-[380px] 2xl:max-h-[450px] rounded-full border-10 border-white shadow-md transition-all duration-300 ease-in-out relative z-1 -ml-15' />
      </div>
    </div>
  ),
  (
    <div className="flex items-center justify-between gap-5 lg:gap-20 flex-col lg:flex-row pb-1.5">
      <div className="w-full xl:w-1/2 pl-0 lg:pl-30 text-center lg:text-left">
        <p className='text-xl text-dark font-great-vibes mb-2'>Explore Now</p>
        <Heading className="mb-3" level={1}>Uncovering Stories, One Trip At A Time</Heading>
        <p className='text-sm mb-4 md:text-base text-dark'>Mauris pulvinar ultrices nibh, vitae fermentum arcu venenatis non. Cras tempor, ante et aliquet commodo, diam nibh faucibus nisl, sed mollis nisi nisi eget ex. Nunc viverra vulputate justo sit amet eleifend.</p>
        <Button onClick={onDiscover}>Discover Now!</Button>
      </div>
      <div className='relative w-full xl:w-1/2 flex justify-center lg:justify-end items-center'>
        <img src={Image1} alt="Banner Image" className='aspect-2/3 max-h-[310px] sm:max-h-[400] md:max-h-[500px] lg:max-h-[400px] xl:max-h-[500px] 2xl:max-h-[600px] rounded-full border-10 border-white shadow-md relative transition-all duration-300 ease-in-out' />
        <img src={Image6} alt="Banner Image" className='aspect-2/3 max-h-[210px] sm:max-h-[280] md:max-h-[380px] lg:max-h-[280px] xl:max-h-[380px] 2xl:max-h-[450px] rounded-full border-10 border-white shadow-md transition-all duration-300 ease-in-out relative z-1 -ml-15' />
      </div>
    </div>
  ),
]


  return (
    <>
      <div className='bg-cover bg-center' style={{ backgroundImage: `url(${BannerBG})` }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} viewport={{ margin: "-300px", once: true }} className='max-w-container mx-auto px-5 py-5 md:py-10 lg:py-15'>
          <SwiperSlider showNavigation={false} slides={slides} autoplay={true} dotsClassName="!h-12 !w-12 !flex !justify-center !items-center" />
        </motion.div>
      </div>
    </>
  )
}

export default Banner
