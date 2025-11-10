import { createContext, useEffect, useState } from "react";

export const CoinContext=createContext(null)

export const CoinContextProvider=(props)=>{
    const [allCoin, setAllCoin]=useState([])
    const [currency, setCurrency]=useState({
        name:'usd',
        symbol:'$'
    })

    const apiKey=process.env.REACT_APP_API_KEY;

    const fetchAllCoin = async()=>{
        const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}&ids=bitcoin&names=Bitcoin&symbols=btc&category=layer-1&price_change_percentage=1h`;
            const options = {
            method: 'GET',
            headers: {'x-cg-demo-api-key': 'CG-W9G3DPua6SHc5xVXBLPxaFzn'},
            body: undefined
            };

            try {
            const response = await fetch(url, options);
            const data = await response.json();
            setAllCoin(data);
            } catch (error) {
            console.error(error);
            }
    }

    useEffect(()=>{
        fetchAllCoin()
    },[currency])
const contextValue={
    allCoin, currency, setCurrency
}

    return(
    <CoinContext.Provider value={contextValue}>
        {props.children}
    </CoinContext.Provider>
    )
    
}