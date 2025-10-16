import { useCart } from '../context/CartContext'

export default function MenuCard({ item }) {
  const { dispatch } = useCart()
  return (
    <div className="card">
      <img src={item.image} alt={item.name} />
      <div className="card-body">
        <div className="space-between">
          <h3 className="card-title">{item.name}</h3>
          <span className="card-price">${item.price.toFixed(2)}</span>
        </div>
        {item.tag && <span className="badge">{item.tag}</span>}
        <div className="row" style={{marginTop:'0.5rem'}}>
          <button className="btn" onClick={() => dispatch({ type: 'ADD', item })}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
  
}
