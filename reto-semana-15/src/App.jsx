import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Main from './components/Main'

function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (burger) => {
    const existingBurger = cart.find(item => item.id === burger.id)
    if (existingBurger) {
      setCart(cart.map(item => 
        item.id === burger.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
    } else {
      setCart([...cart, { ...burger, quantity: 1 }])
    }
  }

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  return (
    <div>
      <Header 
        cart={cart} 
        isCartOpen={isCartOpen} 
        setIsCartOpen={setIsCartOpen}
        removeFromCart={removeFromCart}
      />

      <section className="hero">
        <div className="hero-content">
          <h1>HAMBURGUESA</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sunt nihil 
            eius ab. Inventore, rerum aspernatur quae ipsa voluptas amet 
            accusamus ab quas, minima expedita tenetur. Adipisci alias 
            fugiat aliquam ex!
          </p>
          <div className="hero-buttons">
            <button className="btn-buy">COMPRAR</button>
            <button className="btn-menu">MENÚ</button>
          </div>
        </div>
        
        <div className="hero-image-container">
          <div className="price-tag">$50.00</div>
          <img src="/slider1.jpg" alt="Hamburguesa Principal" className="hero-image" />
        </div>
      </section>

      <Main addToCart={addToCart} />

      <footer className="footer">
        <div className="schedule-section">
          <h2>HORARIO</h2>
          <div className="schedule-info">
            <div>
              <h4>Dirección</h4>
              <p>LOREM IPSUM DOLOR SIT</p>
              <p>CONSECTETUR ADIPISICING ELIT.</p>
            </div>
            <div>
              <h4>Horario</h4>
              <p>LUNES A VIERNES : 9 AM - 8 PM</p>
              <p>SÁBADO Y DOMINGO : 11 AM - 7 PM</p>
            </div>
            <div>
              <h4>Teléfono</h4>
              <p>351-9887</p>
              <p>976-621000</p>
            </div>
            <div>
              <h4>Redes</h4>
              <div className="social-icons">
                <img src="/s1.svg" alt="Facebook" />
                <img src="/s2.svg" alt="Twitter" />
                <img src="/s3.svg" alt="Instagram" />
              </div>
            </div>
          </div>
        </div>
        
        <section>
          <iframe
            className="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d240864.08481701676!2d-99.14361265000001!3d19.3907336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ce0026db097507%3A0x54061076265ee841!2zQ2l1ZGFkIGRlIE3DqXhpY28sIENETVgsIE3DqXhpY28!5e0!3m2!1ses-419!2spe!4v1707086843097!5m2!1ses-419!2spe"
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </section>

        <div className="bottom-footer">
          <div className="logo-footer">
            <img src="/logo.svg" alt="Logo Footer" />
          </div>
          <div className="footer-links">
            <div>
              <h4>LOREM</h4>
              <p>lorem</p>
              <p>lorem</p>
              <p>lorem</p>
              <p>lorem</p>
            </div>
            <div>
              <h4>LOREM</h4>
              <p>lorem</p>
              <p>lorem</p>
              <p>lorem</p>
              <p>lorem</p>
            </div>
            <div>
              <h4>LOREM</h4>
              <p>lorem</p>
              <p>lorem</p>
              <p>lorem</p>
              <p>lorem</p>
            </div>
            <div>
              <h4>REDES</h4>
              <div className="social-icons">
                <img src="/s1.svg" alt="Facebook" />
                <img src="/s2.svg" alt="Twitter" />
                <img src="/s3.svg" alt="Instagram" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App