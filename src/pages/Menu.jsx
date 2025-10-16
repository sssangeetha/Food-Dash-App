import menuData from '../data/menuData'
import MenuCard from '../components/MenuCard'

export default function Menu(){
  return (
    <div>
      <h2>Menu</h2>
      <div className='grid' style={{marginTop:'1rem'}}>
        {menuData.map(item => <MenuCard key={item.id} item={item} />)}
      </div>
    </div>
  )
}

