import React, { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router'
import MultiRangeSlider from 'multi-range-slider-react'
import TourCard from '../components/Ui/TourCard'
import Heading from '../components/Ui/Heading'
import SubBanner from '../components/Ui/SubBanner'
import Lottie from 'lottie-react'
import { useLottie } from 'lottie-react'
import NotFoundAnime from '../assets/animation/No_Data_Animation.json'

const ITEMS_PER_PAGE = 9

const TourListing = () => {
  const API = '/tour-package.json'

  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)

  const [allCategories, setAllCategories] = useState([])
  const [categoryFilters, setCategoryFilters] = useState([])

  const [priceRange, setPriceRange] = useState([0, 5000])
  const [daysRange, setDaysRange] = useState([1, 30])
  const [currentPage, setCurrentPage] = useState(1)

  const navigate = useNavigate()

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch(API)
        const data = await res.json()
        if (Array.isArray(data)) {
          setPackages(data)
          const categories = [...new Set(data.map(pkg => pkg.category?.trim()).filter(Boolean))]
          setAllCategories(categories)
        } else {
          console.error('vul data')
        }
      } catch (error) {
        console.error('Fetch problem:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchPackages()
  }, [])

  const filteredPackages = useMemo(() => {
    return packages.filter(pkg => {
      const category = pkg.category?.trim()
      const categoryMatch = categoryFilters.length === 0 || categoryFilters.includes(category)

      const price = parseFloat(pkg.price?.replace(/[^0-9.]/g, '') || '0')
      const priceMatch = !isNaN(price) && price >= priceRange[0] && price <= priceRange[1]

      const durationStr = pkg.duration || ''
      const match = durationStr.match(/(\d+)\s*Days/i)
      const daysNum = match ? parseInt(match[1], 10) : NaN
      const durationMatch = !isNaN(daysNum) && daysNum >= daysRange[0] && daysNum <= daysRange[1]

      return categoryMatch && priceMatch && durationMatch
    })
  }, [packages, categoryFilters, priceRange, daysRange])

  const totalPages = Math.ceil(filteredPackages.length / ITEMS_PER_PAGE)

  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredPackages.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredPackages, currentPage])

  const handleCategoryChange = category => {
    setCategoryFilters(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
    setCurrentPage(1)
  }

  const handlePriceChange = e => {
    setPriceRange([e.minValue, e.maxValue])
    setCurrentPage(1)
  }

  const handleDaysChange = e => {
    setDaysRange([e.minValue, e.maxValue])
    setCurrentPage(1)
  }

  const goToPage = page => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleClick = (tour) => {
    navigate(`/destination/${tour.destination}`, { state: { tour } });
  }


  return (
    <>
      <SubBanner />
      <div className="max-w-container mx-auto px-5 py-5 md:py-10 lg:py-15 relative">
        <div className="flex flex-wrap md:flex-nowrap w-full gap-5">

          {/* Sidebar Filters */}
          <div className="w-full md:w-1/4 hidden md:block">
            {/* Category Filter */}
            <div className="p-3 md:p-4 xl:p-5 border border-gray-300 rounded-lg">
              <Heading className="pb-3 mb-4 border-b border-gray-300" level={4}>Trip Type</Heading>
              {allCategories.map(cat => (
                <label key={cat} className="flex items-center space-x-3 mb-3 cursor-pointer text-gray-500">
                  <input
                    type="checkbox"
                    checked={categoryFilters.includes(cat)}
                    onChange={() => handleCategoryChange(cat)}
                    className="cursor-pointer h-5 w-5 accent-primary"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>

            {/* Price Range Filter */}
            <div className="p-3 md:p-4 xl:p-5 border border-gray-300 rounded-lg my-3 lg:my-6">
              <Heading className="pb-3 mb-3 border-b border-gray-300" level={4}>
                Price: ${priceRange[0]} – ${priceRange[1]}
              </Heading>
              <MultiRangeSlider
                min={0}
                max={5000}
                step={10}
                minValue={priceRange[0]}
                maxValue={priceRange[1]}
                onChange={handlePriceChange}
                barLeftColor="#ddd"
                barRightColor="#ddd"
                barInnerColor="#FF681A"
                thumbLeftColor="#FF681A"
                thumbRightColor="#FF681A"
                ruler={false}
                className="!shadow-none !border-none"
              />
            </div>

            {/* Duration Filter */}
            <div className="p-3 md:p-4 xl:p-5 border border-gray-300 rounded-lg">
              <Heading className="pb-3 mb-3 border-b border-gray-300" level={4}>
                Duration: {daysRange[0]} – {daysRange[1]}
              </Heading>
              <MultiRangeSlider
                min={1}
                max={30}
                step={1}
                minValue={daysRange[0]}
                maxValue={daysRange[1]}
                onChange={handleDaysChange}
                barLeftColor="#ddd"
                barRightColor="#ddd"
                barInnerColor="#FF681A"
                thumbLeftColor="#FF681A"
                thumbRightColor="#FF681A"
                ruler={false}
                className="!shadow-none !border-none"
              />
            </div>
          </div>

          {/* Tour Cards */}
          <div className="w-full md:w-3/4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
              {loading ? (
                <div className="flex justify-center items-center py-20 col-span-full">
                  <div className="w-10 h-10 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
                </div>
              ) : currentItems.length > 0 ? (
                currentItems.map((tour, i) => (
                  <TourCard
                    key={tour.id || i}
                    image={tour.images?.[0] || ''}
                    title={tour.destination}
                    rating={tour.rating}
                    category={tour.category}
                    duration={tour.duration}
                    price={tour.price}
                    onDetails={() => handleClick(tour)}
                  />
                ))
              ) : (
                <div className="col-span-full text-center text-gray-500">
                  <Lottie
                    animationData={NotFoundAnime}
                    loop
                    autoplay
                    style={{ height: 300 }}
                  />
                  No packages match your filters.
                </div>
              )}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center space-x-4 mt-8">
                <button
                  disabled={currentPage === 1}
                  onClick={() => goToPage(currentPage - 1)}
                  className="px-3 py-1 rounded font-bold text-dark cursor-pointer disabled:cursor-auto disabled:opacity-50"
                >
                  Prev
                </button>

                {[...Array(totalPages)].map((_, idx) => {
                  const pageNum = idx + 1
                  return (
                    <button
                      key={pageNum}
                      onClick={() => goToPage(pageNum)}
                      className={`px-3 py-1 rounded text-dark font-semibold cursor-pointer ${pageNum === currentPage ? 'bg-primary text-white' : ''}`}
                    >
                      {pageNum}
                    </button>
                  )
                })}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => goToPage(currentPage + 1)}
                  className="px-3 py-1 rounded font-bold text-dark cursor-pointer disabled:cursor-auto disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  )
}

export default TourListing
