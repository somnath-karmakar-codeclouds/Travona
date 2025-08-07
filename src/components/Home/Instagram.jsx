import React, { useEffect, useState } from 'react'
import Heading from '../Ui/Heading'
import SwiperSlider from '../Ui/SwiperSlider'
import { motion } from 'framer-motion'
import Parasut from '../../assets/images/perasut.png'


const Instagram = () => {

    const [images, setImages] = useState([]);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const response = await fetch('/tour-package.json');
                const data = await response.json();
                setImages(data);
                const extractedImages = data.flatMap(item => item.images.slice(0, 1));
                setImages(extractedImages);
            } catch (error) {
                console.error('Error fetching images:', error);
            }
        };
        fetchImages();
    }, []);
    const slides = images.map((img, idx) => (
        <div key={idx} className="flex items-center justify-center">
            <img src={img} alt={`Instagram-${idx}`} className="rounded-lg w-full h-52 object-cover object-center" />
        </div>
    ));

    return (
        <div className='max-w-container mx-auto px-5 pb-5 md:pb-10 lg:pb-15 relative'>
            <motion.div initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeIn", delay: 0.5 }} viewport={{ margin: "-200px", once: true }}><Heading className="mb-3 xl:mb-5 2xl:mb-10 text-center" level={2}>Our Instagram Channel</Heading></motion.div>
            <SwiperSlider showNavigation={false} pagination={false} slides={slides} autoplay={true} effect = 'slide' spaceBetween={20}
                breakpoints={{
                    320: { slidesPerView: 2 }, 
                    640: { slidesPerView: 3 },  
                    1024: { slidesPerView: 6 }, 
                }} />
                <motion.img animate={{ y: [0, -30, 0] }} transition={{ duration: 3, repeatType: "loop", repeat: 5000, ease: "easeInOut", }} src={Parasut} alt='Parasut' width={228} className='absolute -left-10 2xl:-left-40 hidden lg:block -top-15' />
        </div>
    )
}

export default Instagram
