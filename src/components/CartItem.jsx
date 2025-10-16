import { useCart } from '../context/CartContext'

export default function CartItem({ item }) {
  const { dispatch } = useCart()
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div>
        <div className="space-between">
          <div>
            <div style={{fontWeight:700}}>{item.name}</div>
            <div style={{color:'#374151'}}>${item.price.toFixed(2)}</div>
          </div>
          <button className="btn" onClick={() => dispatch({ type: 'REMOVE', id: item.id })}>Remove</button>
        </div>
        <div style={{marginTop:'0.5rem'}} className="space-between">
          <div className="qty">
            <button onClick={() => dispatch({ type: 'DEC', id: item.id })}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => dispatch({ type: 'INC', id: item.id })}>+</button>
          </div>
        </div>
      </div>
    </div>
  )
  
}
