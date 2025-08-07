import React from 'react'

const Button = ({
  children,
  type = 'button',
  className = '',
  onClick,
  disabled = false,
  ...props
}) => {
  return (
    <button
      type={type}
      className={`bg-primary hover:bg-secondary text-white px-4 lg:px-6 py-2.5 text-sm lg:text-base font-semibold rounded-md transition duration-300 hover:transition-colors cursor-pointer ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
