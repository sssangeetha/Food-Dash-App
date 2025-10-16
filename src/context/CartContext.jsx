import React, { createContext, useContext, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(i => i.id === action.item.id)
      if (existing) {
        return { ...state, items: state.items.map(i => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i) }
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] }
    }
    case 'REMOVE': return { ...state, items: state.items.filter(i => i.id !== action.id) }
    case 'INC': return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i) }
    case 'DEC': return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i) }
    case 'CLEAR': return { items: [] }
    default: return state
  }
}

const initialState = { items: [] }

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const total = useMemo(() => state.items.reduce((s, i) => s + i.price * i.qty, 0), [state.items])
  const count = useMemo(() => state.items.reduce((s, i) => s + i.qty, 0), [state.items])
  const value = useMemo(() => ({ cart: state.items, dispatch, total, count }), [state.items, total, count])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx

}

