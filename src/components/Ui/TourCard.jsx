import React, { useState } from 'react'
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'
import Button from './Button'
import Heading from './Heading'
import { SlLocationPin } from "react-icons/sl"
import { IoTimeOutline } from "react-icons/io5"

const renderStars = (rating) => {
  const stars = []
  const fullStars = Math.floor(rating)
  const hasHalf = rating - fullStars >= 0.5
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0)

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={`full-${i}`} className="mr-0.5" />)
  }
  if (hasHalf) {
    stars.push(<FaStarHalfAlt key="half" className="mr-0.5" />)
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<FaRegStar key={`empty-${i}`} className="mr-0.5" />)
  }
  return stars
}

const TourCard = ({
  image,
  title,
  rating = 0,
  category,
  duration,
  price,
  onDetails,
}) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false)

  return (
    <div className="bg-white rounded-lg shadow-[0_0px_4px_2px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col p-3">
      <div className="overflow-hidden h-52 rounded-lg relative bg-gray-100">
        {!isImageLoaded && (
          <div className="absolute inset-0 flex justify-center items-center bg-gray-200 animate-pulse z-10">
            <div className="w-10 h-10 border-4 border-primary border-dashed rounded-full animate-spin" />
          </div>
        )}
        <img
          src={image}
          alt={title}
          className={`w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105 ${isImageLoaded ? '' : 'opacity-0'}`}
          onLoad={() => setIsImageLoaded(true)}
        />
      </div>

      <div className="pt-3 flex flex-col flex-1">
        <Heading level={5} className='font-bold mb-1 truncate'>{title}</Heading>
        <span className="flex text-yellow-500 text-sm">
          {renderStars(rating)}
        </span>
        <div className="grid grid-cols-[60%_40%] mt-5 divide-x-1 items-center divide-gray-500">
          <div>
            <div className='flex gap-2 items-center text-gray-500 mb-2'><SlLocationPin />{category}</div>
            <div className='flex gap-2 items-center leading-5 text-gray-500 pr-2'><IoTimeOutline />{duration}</div>
          </div>
          <div className="text-primary font-bold text-2xl text-right font-lora">{price}</div>
        </div>
        <Button onClick={onDetails} className="w-full mt-3">
          View Details
        </Button>
      </div>
    </div>
  )
}

export default TourCard
