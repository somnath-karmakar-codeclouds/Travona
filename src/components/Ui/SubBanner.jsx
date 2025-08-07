import React from 'react'
import { useLocation } from 'react-router'
import BannerBg from '../../assets/images/Inner_Banner.jpg'
import Heading from './Heading'
import { Link } from 'react-router'
import { FaChevronRight } from "react-icons/fa";

const SubBanner = ({ title }) => {
    const location = useLocation();
    const pathname = location.pathname;
    const segments = pathname.split('/').filter(Boolean);
    const rawPageName = segments[segments.length - 1] || 'home';
    const fallbackPageName = decodeURIComponent(rawPageName);
    const pageName = title || fallbackPageName;

    return (
        <div className='aspect-5/1 bg-center flex justify-center items-center py-4 md:py-0' style={{ backgroundImage: `url(${BannerBg})` }}>
            <div>
                <Heading className="mb-3 text-center capitalize text-white" level={1}>{pageName}</Heading>
                <div className='flex items-center gap-5 mt-4 justify-center text-white'>
                    <Link to="/" className='hover:text-primary transition-colors duration-200'>Home</Link>
                    <FaChevronRight />
                    <span className='capitalize'>{pageName}</span>
                </div>
            </div>
        </div>
    )
}

export default SubBanner
