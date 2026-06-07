import { burgers } from '../data/burgers'
import BurgerCard from './BurgerCard'

function Main({ addToCart }) {
  return (
    <main className="main-section">
      <div className="main-container">
        <h3 className="section-title">Hamburguesa</h3>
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
      </div>
    </main>
  )
}

export default Main