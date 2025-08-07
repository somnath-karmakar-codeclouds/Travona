import React from 'react'
import Banner from '../components/Home/Banner'
import About from '../components/Home/About'
import PopularPackage from '../components/Home/PopularPackage'
import Video from '../components/Home/Video'
import Category from '../components/Home/Category'
import Testimonial from '../components/Home/Testimonial'
import Instagram from '../components/Home/Instagram'

const Home = () => {
  return (
    <div>
      <Banner />
      <About />
      <PopularPackage />
      <Video />
      <Category />
      <Testimonial />
      <Instagram />
    </div>
  )
}

export default Home
