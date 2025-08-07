import React, { useEffect, useState } from 'react'
import { motion as Motion } from 'motion/react'
import { useNavigate } from 'react-router'
import Heading from '../Ui/Heading'
import PatternBg from '../../assets/images/pattern-bg.jpg'
import TourCard from '../Ui/TourCard'
import Button from '../Ui/Button'
import { useLocation } from 'react-router'

const PopularPackage = () => {
    const API = "/tour-package.json"
    const [packages, setPackages] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()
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

    const handleClick = (tour) => {
        navigate(`/destination/${tour.destination}`, { state: { tour } });
    }
    const location = useLocation()
    const onDiscover = () => {
        navigate('/destination')
    }

    return (
        <div style={{ backgroundImage: `url(${PatternBg})` }}>
            <div className='max-w-container mx-auto px-5 py-5 md:py-10 lg:py-15'>
                <Motion.p initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn" }} viewport={{ margin: "-200px", once: true }} className='text-xl text-dark font-great-vibes mb-2 text-center'>Awesome Tours</Motion.p>
                <Motion.div initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 0.5 }} viewport={{ margin: "-200px", once: true }}><Heading className="mb-3 text-center" level={2}>Most Popular Tours</Heading></Motion.div>
                <Motion.p initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 1 }} viewport={{ margin: "-200px", once: true }} className='text-sm md:text-base text-gray-500 text-center w-full max-w-2xl mx-auto'>Contrary to popular belief, Lorem Ipsum is not simply random text. It  has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.</Motion.p>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10'>
                    {
                        packages.slice(0, 4).map((tour, index) => (
                            <TourCard
                                key={tour.id || index}
                                image={tour.images && tour.images[0] ? tour.images[0] : ''}
                                title={tour.destination}
                                rating={tour.rating}
                                category={tour.category}
                                duration={tour.duration}
                                price={tour.price}
                                onDetails={() => handleClick(tour)}
                            />
                        ))
                    }
                </div>
                <div className='text-center mt-10'>
                    <Button onClick={onDiscover}>View More</Button>
                </div>
            </div>
        </div>
    )
}

export default PopularPackage
