import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className='hero'>
      <div>
        <h1>Delicious meals, delivered fast 🍕</h1>
        <p>Discover local favorites and new cravings. Build your order in seconds and track it all the way to your door.</p>
        <div className='row'>
          <Link to='/menu' className='btn'>Browse Menu</Link>
          <a href='https://github.com' target='_blank' rel='noreferrer' className='btn secondary'>Star on My GitHub</a>
        </div>
      </div>
      <img src='/images/hero.jpg' alt='Food' style={{width:'100%',borderRadius:'1rem'}} />
    </div>
  )
}

