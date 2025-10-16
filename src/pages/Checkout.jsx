import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

export default function Checkout(){
  const { total, cart, dispatch } = useCart()
  const nav = useNavigate()
  const [form, setForm] = useState({ name:'', address:'', phone:'' })

  const submit = (e)=>{
    e.preventDefault()
    if(!form.name || !form.address || !form.phone) return alert('Please fill all fields')
    dispatch({ type:'CLEAR' })
    nav('/order-status', { state: { orderId: Math.floor(Math.random()*1e6), total, items: cart, eta: '30-40 min' } })
  }

  return (
    <div>
      <h2>Checkout</h2>
      <form className='form' onSubmit={submit}>
        <div>
          <label>Name</label>
          <input className='input' value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        </div>
        <div>
          <label>Address</label>
          <input className='input' value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
        </div>
        <div>
          <label>Phone</label>
          <input className='input' value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
        </div>
        <div className='space-between'>
          <div className='total'>Total: ${total.toFixed(2)}</div>
          <button className='btn' type='submit'>Place Order</button>
        </div>
      </form>
    </div>
  )
  
}
