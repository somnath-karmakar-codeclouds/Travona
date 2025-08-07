import React from 'react'
import { motion as Motion } from 'motion/react'
import About1 from '../../assets/images/about-1.jpg'
import About2 from '../../assets/images/about-2.jpg'
import MeryRound from '../../assets/images/round.png'
import Heading from '../Ui/Heading'
import { AiOutlineFlag } from "react-icons/ai";
import { AiOutlineBarChart } from "react-icons/ai";
import Button from '../Ui/Button'
import { useNavigate } from 'react-router'
import { useLocation } from 'react-router'



const About = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const onDiscover = () => {
        navigate('/destination')
    }
    return (
        <>
            <div className="max-w-container mx-auto px-5 py-5 md:py-10 lg:py-15 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-5 md:gap-10 lg:gap-15">
                <div className='relative pb-25'>
                    <Motion.img initial={{ opacity: 0, y: -20, x: -20 }} whileInView={{ opacity: 1, y: 0, x: 0 }} transition={{ duration: 1, ease: "anticipate" }} viewport={{ margin: "-200px", once: true }} src={About1} className="w-full max-w-[70%]  aspect-square rounded-lg relative z-8" alt='About 1' />
                    <Motion.img animate={{ y: [0, -30, 0] }} transition={{ duration: 3, repeatType: "loop", repeat: 5000, ease: "easeInOut", }} src={MeryRound} className="w-full aspect-square max-w-[215px] rounded-lg absolute top-7 right-0 z-5" alt='round' />
                    <Motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ delay: 4, duration: 1, once: true, ease: "easeInOut" }} viewport={{ margin: "-400px" }} className="w-[40%] lg:w-auto justify-center bg-primary text-white inline-flex items-center gap-2 text-center rounded-lg px-5 pt-1 sm:pt-3 absolute bottom-15 left-5 lg:left-10 xl:left-12 z-10 text-xs sm:text-sm xl:text-base"><span className='font-great-vibes text-[40px] xl:text-[85px] leading-16'>25</span>&nbsp;Years of Experince</Motion.div>
                    <Motion.img src={About2} initial={{ opacity: 0, y: 20, x: 20 }} whileInView={{ opacity: 1, y: 0, x: 0 }} transition={{ duration: 1.5, ease: "anticipate" }} viewport={{ margin: "-100px", once: true }} className="w-full aspect-square max-w-[50%] rounded-lg absolute bottom-0 right-0 z-12" alt='About 2' />
                </div>
                <div className='text-center lg:text-left'>
                    <Motion.p initial={{ x: 40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn" }} viewport={{ margin: "-200px", once: true }} className='text-xl text-dark font-great-vibes mb-2'>About Travona</Motion.p>
                    <Motion.div initial={{ x: 40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 0.5 }} viewport={{ margin: "-200px", once: true }}><Heading className="mb-3" level={2}>Great Opportunity for Adventure & Travels</Heading></Motion.div>
                    <Motion.p initial={{ x: 40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 1 }} viewport={{ margin: "-200px", once: true }} className='text-sm md:text-base text-gray-500'>It is a long established fact that a reader will be distracted the readable content of a page when looking at layout the point. It is a long established fact that a reader will be distracted the readable content of a page when looking at layout the point.</Motion.p>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4 md:mt-5 pb-6 mb-6 border-b border-dark/50'>
                        <Motion.div initial={{ x: 40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 1.5 }} viewport={{ margin: "-200px", once: true }} className='flex flex-col lg:flex-row justify-center lg:justify-start items-center lg:items-start gap-3 lg:gap-6'>
                            <AiOutlineFlag className='text-5xl text-primary' />
                            <div>
                                <Heading level={5}>Trusted Travel Guide</Heading>
                                <p className='text-sm md:text-base text-gray-500'>Aliquam erat volutpat Nullam imperdiet</p>
                            </div>
                        </Motion.div>
                        <Motion.div initial={{ x: 40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 1.5 }} viewport={{ margin: "-200px", once: true }} className='flex flex-col lg:flex-row justify-center lg:justify-start items-center lg:items-start gap-3 lg:gap-6'>
                            <AiOutlineBarChart className='text-5xl text-primary' />
                            <div>
                                <Heading level={5}>Mission & Vision</Heading>
                                <p className='text-sm md:text-base text-gray-500'>Aliquam erat volutpat Nullam imperdiet</p>
                            </div>
                        </Motion.div>
                    </div>
                    <Motion.div initial={{ x: 40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 1.5 }} viewport={{ margin: "-120px", once: true }}><Button onClick={onDiscover}>Discover More</Button></Motion.div>
                </div>
            </div>
        </>
    )
}

export default About
