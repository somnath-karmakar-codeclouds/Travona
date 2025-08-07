import React, { useEffect, useState } from 'react'
import PatternBg from '../../assets/images/pattern-bg.jpg'
import { motion } from 'motion/react'
import Heading from '../Ui/Heading'
import { FaArrowRightLong } from "react-icons/fa6";
import Button from '../Ui/Button';
import { useLocation } from 'react-router';
import { useNavigate } from 'react-router';

const Category = () => {

    const API = "/tour-package.json"
    const [packages, setPackages] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchPackages = async () => {
        try {
            const response = await fetch(API)
            const data = await response.json();
            setPackages(data);
            setLoading(false)
        } catch (error) {
            console.error('Failed to fetch packages:', error)
        } finally {
            setLoading(false)
        }
    }


    useEffect(() => {
        fetchPackages()
    }, [])

    const location = useLocation()
    const navigate = useNavigate()
    const handleNavigate = () => {
        navigate('/destination')
    }

    return (
        <>
            <div style={{ backgroundImage: `url(${PatternBg})` }}>
                <div className='max-w-container mx-auto px-5 py-5 md:py-10 lg:py-15'>
                    <motion.p initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn" }} viewport={{ margin: "-200px", once: true }} className='text-xl text-dark font-great-vibes mb-2 text-center'>Go & Discover</motion.p>
                    <motion.div initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 0.5 }} viewport={{ margin: "-200px", once: true }}><Heading className="mb-3 text-center" level={2}>Find the Thrill. Live the Moment.</Heading></motion.div>
                    <motion.p initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 1 }} viewport={{ margin: "-200px", once: true }} className='text-sm md:text-base text-gray-500 text-center w-full max-w-2xl mx-auto'>There are many variations of passages of Lorem Ipsum available, but the  majority have suffered alteration in some form, by injected humour, or  randomised words </motion.p>
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10'>
                        {
                            packages.slice(0, 4).map((tour, index) => (
                                <div key={tour.id}>
                                    <img className='rounded-lg h-52 object-cover object-center' src={tour.images && tour.images[0] ? tour.images[0] : ''} />
                                    <Heading className="mt-3 flex gap-5 items-center" level={5}>{tour.category} <FaArrowRightLong /></Heading>
                                </div>
                            ))
                        }
                    </div>
                    <div className='text-center mt-10'>
                        <Button onClick={handleNavigate}>Discover More</Button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Category
