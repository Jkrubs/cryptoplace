import React, {  useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { CoinContext } from '../Context/CoinContext'
import './CoinDetails.css'


export const CoinDetails = () => {
    const {id} = useParams()
    const [coinData, setCoinData]=useState()
    const {currency}=useContext(CoinContext)

    const fetchCoinData= async()=>{
        const url = `https://api.coingecko.com/api/v3/coins/${id}`;
        const options = {
        method: 'GET',
        headers: {'x-cg-demo-api-key': 'CG-W9G3DPua6SHc5xVXBLPxaFzn'},
        body: undefined
        };

        try {
        const response = await fetch(url, options);
        const data = await response.json();
        setCoinData(data);
        } catch (error) {
        console.error(error);
        }
    }
    useEffect(()=>{
        fetchCoinData()
    })

    if(coinData){
      return (
   <div className="coin-details">
    <div className="name">
        <img src={coinData.image.large} alt="" />
        <h1>{`${coinData.name} (${coinData.symbol.toUpperCase()})`}</h1>
    </div>
    <div className="other-details">
        <div className="detail">
            <div className="title">Crypto Market Rank</div>
            <div className="number">{coinData.market_cap_rank}</div>
        </div>
        <div className="detail">
            <div className="title">Current Price</div>
            <div className="number">{currency.symbol} {coinData.market_data.current_price[currency.name].toLocaleString()}</div>
        </div>
        <div className="detail">
            <div className="title">Market Cap</div>
            <div className="number">{currency.symbol} {coinData.market_data.market_cap[currency.name].toLocaleString()}</div>
        </div>
        <div className="detail">
            <div className="title">24 Hour High</div>
            <div className="number">{currency.symbol} {coinData.market_data.high_24h[currency.name].toLocaleString()}</div>
        </div>
        <div className="detail">
            <div className="title">24 Hour Low</div>
            <div className="number">{currency.symbol} {coinData.market_data.low_24h[currency.name].toLocaleString()}</div>
        </div>
    </div>
   </div>
  )  
    }else{
        return(
        <div className="spinner">
            <div className="spin">
                
            </div>
        </div>
        )
    }
  
}
