import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { CoinContext } from '../Context/CoinContext'

export const CoinDetails = () => {
    const {id} = useParams()
    const [coinData, setCoinData]=useState()
    const{currency}=useContext(CoinContext)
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
    },[currency])

    if(coinData){
      return (
   <div className="coin-details">
    <h1>{coinData.name}</h1>
   </div>
  )  
    }else{
        <div className="loading">
            <h1>Loading ...</h1>
        </div>
    }
  
}
