import React from 'react'

const headingClasses = {
  1: 'text-4xl md:text-5xl font-extrabold font-lora font-dark',
  2: 'text-3xl md:text-4xl font-bold font-lora font-dark',
  3: 'text-2xl md:text-3xl font-bold font-lora font-dark',
  4: 'text-xl md:text-2xl font-semibold font-lora font-dark',
  5: 'text-lg md:text-xl font-semibold font-lora font-dark',
  6: 'text-base md:text-lg font-medium font-lora font-dark',
}

const Heading = ({ level = 2, children, className = '' }) => {
  const Tag = `h${level}`
  const classes = headingClasses[level] || headingClasses[2]

  return (
    <Tag className={`${classes} text-dark ${className}`}>
      {children}
    </Tag>
  )
}

export default Heading
