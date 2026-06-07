function BurgerCard({ img, name, price, id, addToCart }) {
  return (
    <div className="card">
      <img src={img} alt={name} className="card-img" />
      <div className="card-info">
        <h3>{name}</h3>
        <p>${price}</p>
        <button 
          className="btn-add" 
          onClick={() => addToCart({ img, name, price, id })}
        >
          Añadir al carrito
        </button>
      </div>
    </div>
  )
}

export default BurgerCard