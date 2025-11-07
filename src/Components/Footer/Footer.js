import React from 'react'
import './Footer.css'

export const Footer = () => {
    const date = new Date()
  return (
    <div className="footer">
        <p> &copy; All rights reserved {date.getFullYear()} - Cryptoplace</p>
    </div>
  )
}
