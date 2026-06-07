import { burgers } from '../data/burgers'
import BurgerCard from './BurgerCard'

function Main({ addToCart }) {
  return (
    <main>
      <div className="burger-grid">
        {burgers.map((burger) => (
          <BurgerCard 
            key={burger.id}
            id={burger.id}
            img={burger.img}
            name={burger.name}
            price={burger.price}
            addToCart={addToCart}
          />
        ))}
      </div>
    </main>
  )
}

export default Main