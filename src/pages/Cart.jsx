import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'

export default function Cart(){
  const { cart, total } = useCart()
  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length===0 ? (
        <p>Your cart is empty. <Link to='/menu'>Browse the menu</Link>.</p>
      ) : (
        <>
          <div className='cart-list'>
            {cart.map(item => <CartItem key={item.id} item={item} />)}
          </div>
          <div className='space-between'>
            <div className='total'>Total: ${total.toFixed(2)}</div>
            <Link to='/checkout' className='btn'>Checkout</Link>
          </div>
        </>
      )}
    </div>
  )
}

