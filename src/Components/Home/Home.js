import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
import { Hero } from '../Hero/Hero'
import { Coin } from '../Coins/Coin'
import { CoinContext } from '../Context/CoinContext'

export const Home = () => {
  const {allCoin, currency}=useContext(CoinContext)
  const [displayCoin, setDisplayCoin]=useState([])
  useEffect(()=>{
    setDisplayCoin(allCoin)
  },[allCoin, currency])
  return (
    <div className="home-page">
        <Hero displayCoin={displayCoin} setDisplayCoin={setDisplayCoin} currency={currency}/>
        {allCoin?
        <Coin displayCoin={displayCoin} setDisplayCoin={setDisplayCoin} currency={currency}/>
        :
        <div className="spinner">
          <div className="spin"></div>
        </div>
        }
        
    </div>
  )
}
