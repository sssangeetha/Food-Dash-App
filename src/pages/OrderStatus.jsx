import { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'

const steps=['Order Placed','Preparing','Out for Delivery','Delivered']

export default function OrderStatus(){
  const { state } = useLocation()
  const [idx, setIdx] = useState(0)

  useEffect(()=>{ const t=setInterval(()=>setIdx(i=>Math.min(steps.length-1,i+1)),2000); return ()=>clearInterval(t) },[])

  if(!state){ return <p>No order found. <Link to='/menu'>Place a new order</Link>.</p> }

  return (
    <div>
      <h2>Order #{state.orderId}</h2>
      <p>ETA: {state.eta}</p>
      <ol>
        {steps.map((s,i)=>(
          <li key={s} style={{margin:'0.5rem 0', fontWeight: i<=idx?700:400}}>
            {i<=idx?'✅ ':'⏳ '}{s}
          </li>
        ))}
      </ol>
      {idx===steps.length-1 && (<p>Enjoy your meal! <Link to='/menu'>Order again</Link>.</p>)}
    </div>
  )
}

