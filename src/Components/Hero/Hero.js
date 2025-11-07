import React, { useState } from 'react'
import './Hero.css'
export const Hero = ({displayCoin, setDisplayCoin}) => {
  const [input, setInput]=useState("")
  
  const handleInput=(event)=>{
    setInput(event.target.value)
    if(event.target.value==="") {
      setDisplayCoin(displayCoin)
    }
  }

  const handleSubmit= async (event)=>{
    event.preventDefault()
    const coins = await displayCoin.filter((item)=>{
      return item.name.toLowerCase().includes(input.toLowerCase())
    })
    setDisplayCoin(coins)
  }
  return (
   <div className="hero">
    <h1>Largest<br/> Crypto Marketplace</h1>
    <p>Welcome to the world's largest cryptocurrency marketplace. Sign <br/>up to explore more about cryptos.</p>
    <div className="search-bar">
        <form className='form' action="" onSubmit={handleSubmit}>
             <input type="text" required value={input} list='coinlist' placeholder='Search Crypto...' onChange={handleInput}/>
             <datalist id='coinlist'>
              {displayCoin.map((item, index)=>{ return <option key={index}>{item.name}</option>})}
             </datalist>
             <button type='submit'>Search</button>
        </form>
        
       
    </div>
   </div>
  )
}
