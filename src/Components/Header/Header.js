import React, { useContext } from 'react'
import logo from 'C:/Users/HP/Desktop/Cryptoplace/cryptoplace/src/assets/logo.png'
import icon from 'C:/Users/HP/Desktop/Cryptoplace/cryptoplace/src/assets/arrow_icon.png'
import './Header.css'
import {CoinContext} from '../Context/CoinContext'
import { Link } from 'react-router-dom'
export const Header = () => {
    const{currency, setCurrency}=useContext(CoinContext)

    const handleCurrency=(event)=>{
        switch(event.target.value){
            default:{
                setCurrency({name:"usd", symbol:"$"});
                break;
            }
            case "eur":{
                setCurrency({name:"eur", symbol:"€"});
                break;
            }
            case "usd":{
                setCurrency({name:"usd", symbol:"$"});
                break;
            }
            case "inr":{
                setCurrency({name:"inr", symbol:"₹"});
                break;
            }
        }

    }
   
  return (
   <div className="header">
    <div className="logo">
        <Link to={'/'}><img src={logo} alt="" /></Link>
    </div>
    <div className="menu">
        <ul>
            <li>Home</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Blog</li>
        </ul>
    </div>
    <div className="button-menu">
        <select onChange={handleCurrency} name="" id="">
            <option value="usd">USD</option>
            <option value="eur">EUR</option>
            <option value="inr">INR</option>
        </select>
        <button className='sign-up'>Sign up<img src={icon} alt=''/></button>
    </div>
   </div>
  )
}
