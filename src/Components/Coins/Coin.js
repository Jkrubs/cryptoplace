
import { Link } from 'react-router-dom'
import './Coin.css'

export const Coin = ({displayCoin, setDisplayCoin, currency}) => {
  return (
   <div className="coins">
    <div className="table-layout">
      <p>#</p>
      <p>Coins</p>
      <p>Price</p>
      <p>24 H Change</p>
      <p id='cap'>Market cap</p>
    </div>
    <div className="coin">
      {
        displayCoin.slice(0,10).map((item)=>(
            <Link to={`/coin/${item.id}`} className="table-layout">
              <p>{item.market_cap_rank}</p>
              <div className='coin-name'>
                <img src={item.image} alt="" />
                <p>{item.name} - {item.symbol}</p>
                </div>
              <p>{currency.symbol} {item.current_price.toLocaleString()}</p>
              <p className={item.market_cap_change_percentage_24h>0?'green':'red'}>{item.market_cap_change_percentage_24h}</p>
              <p id='cap'>{currency.symbol} {item.market_cap.toLocaleString()}</p>
            </Link>
          
        )
          
        )
      }
    </div>
   </div>
  )
}
