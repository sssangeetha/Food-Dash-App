import { NavLink, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { count } = useCart()
  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="brand">FoodDash</Link>
        <div className="nav-links">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/menu" className="nav-link">Menu</NavLink>
          <NavLink to="/cart" className="nav-link">Cart ({count})</NavLink>
        </div>
      </div>
    </nav>
  )
  
}
