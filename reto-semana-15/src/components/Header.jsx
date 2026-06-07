function Header({ cart, isCartOpen, setIsCartOpen, removeFromCart }) {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)

  return (
    <header className="header">
      <nav className="nav-links">
        <a href="#inicio">Inicio</a>
        <a href="#servicio">Servicio</a>
        <a href="#productos">Productos</a>
      </nav>
      
      <div className="logo">
        <img src="/logo.svg" alt="Logo Food Divcode" style={{ width: '150px' }} />
      </div>

      <div className="cart-icon-container" onClick={() => setIsCartOpen(!isCartOpen)}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="icon-cart"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
        <div className="cart-counter">{totalItems}</div>

        {isCartOpen && (
          <div className="cart-dropdown" onClick={(e) => e.stopPropagation()}>
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <span className="cart-item-qty">{item.quantity}</span>
                <span className="cart-item-name">{item.name}</span>
                <span className="cart-item-price">${item.price * item.quantity}</span>
                <span className="cart-item-delete" onClick={() => removeFromCart(item.id)}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="icon-close"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </span>
              </div>
            ))}
            <div className="cart-total">
              Total: ${totalPrice}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header