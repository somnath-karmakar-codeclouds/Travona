'use client';

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Heading from '../Ui/Heading'
import Button from '../Ui/Button';
import Image1 from '../../assets/images/discover-1.jpg'
import Image2 from '../../assets/images/discover-2.jpg'
import Image3 from '../../assets/images/discover-3.jpg'
import { IoPlayCircleOutline } from "react-icons/io5";


const Video = () => {
    const [isOpen, setIsOpen] = useState(false);
    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);
    return (
        <>
            <div className='max-w-container mx-auto px-5 py-5 md:py-10 lg:py-15 grid grid-cols-1 lg:grid-cols-2 gap-5'>
                <div>
                    <div className='pr-0 lg:pr-15'>
                        <motion.p initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn" }} viewport={{ margin: "-200px", once: true }} className='text-xl text-dark font-great-vibes mb-2 text-center lg:text-left'>Go & Discover The Beauty</motion.p>
                        <motion.div initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 0.5 }} viewport={{ margin: "-200px", once: true }}><Heading className="mb-3 text-center lg:text-left" level={2}>Breathtaking Mountains & Terrains </Heading></motion.div>
                        <motion.p initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 1 }} viewport={{ margin: "-200px", once: true }} className='text-sm md:text-base text-gray-500 text-center lg:text-left'>There are many variations of passages of Lorem Ipsum available, but the  majority have suffered alteration in some form, by injected humour, or  randomised words which don't look even slightly believable.</motion.p>
                    </div>
                    <div className='grid grid-cols-2 gap-5 mt-5'>
                        <motion.img initial={{opacity: 0}} whileInView={{opacity:1}} transition={{duration:0.6, ease:"easeInOut", delay: 0.5}} viewport={{ margin: "-100px", once: true }} src={Image1} alt='Discover' className='rounded-lg' />
                        <motion.img initial={{opacity: 0}} whileInView={{opacity:1}} transition={{duration:1, ease:"easeInOut", delay: 1}} viewport={{ margin: "-100px", once: true }} src={Image2} alt='Discover' className='rounded-lg' />
                    </div>
                </div>
                <motion.div className='bg-cover bg-center flex justify-center items-center rounded-lg relative aspect-square lg:aspect-auto' initial={{opacity: 0}} whileInView={{opacity:1}} transition={{duration:1.4, ease:"easeInOut", delay: 1.5}} viewport={{ margin: "-100px", once: true }} style={{ backgroundImage: `url(${Image3})` }}>
                    <motion.div className='relative lg:absolute top-0 lg:top-10 left-0 lg:-left-14' initial={{ x: -100 }} whileInView={{ x: 0 }} transition={{ duration:1, ease:"easeInOut", delay: 1.5 }} viewport={{ margin: "-50px", once: true }}><Button
                        onClick={openModal}
                        className='flex items-center gap-3'
                    >
                        Watch Video <IoPlayCircleOutline className='text-2xl font-bold' />
                    </Button></motion.div>
                </motion.div>
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeModal}
                    >
                        <motion.div
                            className="bg-white rounded-xl overflow-hidden shadow-lg w-full max-w-3xl"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative">
                                <button
                                    onClick={closeModal}
                                    className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full w-8 h-8 flex items-center justify-center z-10 cursor-pointer"
                                >
                                    ✕
                                </button>
                                <iframe className='w-full' width="" height="355" src="https://www.youtube.com/embed/X-w0QHP0ovk?si=IfwGi5OZB-MdHFaA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Video
