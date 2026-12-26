/*********************************************************************************
 *
 *   ██████╗  █████╗ ██╗   ██╗    ██████╗     ██████╗ ███████╗ █████╗  ██████╗████████╗
 *   ██╔══██╗██╔══██╗╚██╗ ██╔╝    ╚════██╗    ██╔══██╗██╔════╝██╔══██╗██╔════╝╚══██╔══╝
 *   ██║  ██║███████║ ╚████╔╝      █████╔╝    ██████╔╝█████╗  ███████║██║        ██║   
 *   ██║  ██║██╔══██║  ╚██╔╝       ╚═══██╗    ██╔══██╗██╔══╝  ██╔══██║██║        ██║   
 *   ██████╔╝██║  ██║   ██║       ██████╔╝    ██║  ██║███████╗██║  ██║╚██████╗   ██║   
 *   ╚═════╝ ╚═╝  ╚═╝   ╚═╝       ╚═════╝     ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝   ╚═╝   
 *
 *       >>> DAY 3 REVISION: SIMON'S SIMPLE REACT MASTERCLASS (LESSONS 01 - 10) <<<
 *       >>> ULTRA-EASY TO READ, SUPER CONCISE, COVERS 100% OF EVERY TOPIC <<<
 *
 *********************************************************************************/

import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';

/*================================================================================
  📌 LESSON 1: REACT BASICS & JSX
==================================================================================
  Goal: Show HTML on the screen using React.
================================================================================*/

// 1. How React puts HTML on the screen:
const root = ReactDOM.createRoot(document.querySelector('.js-container'));
root.render(<App />);

// 2. JSX Rules (Very simple!):
function Lesson1() {
  const product = 'Cotton socks';
  const price = 10;

  return (
    // Rule 1: Always wrap everything in ONE parent tag (or an empty tag <> </>)
    <>
      {/* Rule 2: Use {} to put JavaScript variables inside HTML */}
      <p>{product}</p>
      <p>Price: ${price}</p>

      {/* Rule 3: Use className instead of class */}
      <button className="add-to-cart-btn">Add to Cart</button>

      {/* Rule 4: Tags that don't have a closing tag MUST end with /> */}
      <img src="cotton-socks.png" alt="Socks" />
      <input type="text" />
    </>
  );
}


/*================================================================================
  📌 LESSON 2: COMPONENTS & PROPS
==================================================================================
  Goal: Reusable HTML blocks that can take different data (props).
================================================================================*/

// 1. Component = A function that returns HTML (Name MUST start with a Capital letter!)
// Props = The inputs passed into the component (like function parameters)
function ProductCard({ name, price, discountPrice }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Price: ${price}</p>
      {/* Conditional rendering: Only show discount if it exists! */}
      {discountPrice && <p>Discount: ${discountPrice}</p>}
      <button>Add to Cart</button>
    </div>
  );
}

// 2. Reusing the component with different data:
function Lesson2() {
  return (
    <div>
      <ProductCard name="Cotton socks" price="10.90" discountPrice="5.90" />
      <ProductCard name="Tennis balls" price="8.00" />
      <ProductCard name="Plain t-shirt" price="7.99" />
    </div>
  );
}


/*================================================================================
  📌 LESSON 3: STATE (`useState`)
==================================================================================
  Goal: Change data on the screen when a user clicks or types.
  Rule: When state changes, React automatically re-draws (re-renders) the HTML!
================================================================================*/

function Lesson3() {
  // 1. Simple Number State:
  const [count, setCount] = useState(0);

  // 2. Simple Boolean State (Toggle Like / Dislike):
  const [isLiked, setIsLiked] = useState(false);

  // 3. Array State (Chat messages):
  const [messages, setMessages] = useState(['Hello', 'How can I help you?']);

  function addMessage() {
    // ⚠️ In React, NEVER use messages.push()! Always use [...messages, newItem]:
    setMessages([...messages, 'New message from user']);
  }

  return (
    <div>
      {/* 1. Counter button: */}
      <button onClick={() => setCount(count + 1)}>
        Clicked {count} times
      </button>

      {/* 2. Like button: */}
      <button onClick={() => setIsLiked(!isLiked)}>
        {isLiked ? '❤️ Liked' : '🤍 Like'}
      </button>

      {/* 3. Showing the array of messages: */}
      <button onClick={addMessage}>Add Message</button>
      {messages.map((msg, index) => (
        <p key={index}>{msg}</p>
      ))}
    </div>
  );
}


/*================================================================================
  📌 LESSON 4: CSS, useRef & CONTROLLED INPUTS
==================================================================================
  Goal: Changing styles with state, typing in inputs, and auto-focusing.
================================================================================*/

function Lesson4() {
  // 1. Dynamic CSS (change class based on state):
  const [isOn, setIsOn] = useState(true);

  // 2. Controlled Input (Input value is saved in React state):
  const [inputText, setInputText] = useState('');

  // 3. useRef (Grabbing an HTML element to focus it or scroll it):
  const inputRef = useRef(null);

  function handleFocus() {
    // Focus the input box directly:
    inputRef.current.focus();
  }

  return (
    <div>
      {/* Dynamic CSS: If isOn is true, use 'btn-on', otherwise 'btn-off' */}
      <button
        className={isOn ? 'btn-on' : 'btn-off'}
        onClick={() => setIsOn(!isOn)}
      >
        {isOn ? 'ON' : 'OFF'}
      </button>

      {/* Controlled Input: value is synced with inputText state */}
      <input
        ref={inputRef}
        type="text"
        value={inputText}
        onChange={(event) => setInputText(event.target.value)}
        placeholder="Type a message..."
      />

      <button onClick={handleFocus}>Focus Input Box</button>
      <p>You typed: {inputText}</p>
    </div>
  );
}


/*================================================================================
  📌 LESSON 5: VITE TOOLING & "LIFTING STATE UP"
==================================================================================
  Goal: Splitting code into files and sharing data between components.
================================================================================*/

// In real projects (Vite), each component has its own file:
// - Header.jsx
// - Product.jsx
// - App.jsx

// "Lifting State Up":
// If the Header needs to show cart count, and the Product button needs to ADD to cart,
// we put the `cart` state in their PARENT component (App.jsx):

function Header({ cartCount }) {
  return <nav>🛒 Cart: {cartCount} items</nav>;
}

function ProductItem({ name, onAddToCart }) {
  return (
    <div>
      <p>{name}</p>
      <button onClick={onAddToCart}>Add to Cart</button>
    </div>
  );
}

function Lesson5App() {
  const [cart, setCart] = useState([]);

  function addToCart(productName) {
    setCart([...cart, productName]);
  }

  return (
    <div>
      {/* Header receives the count */}
      <Header cartCount={cart.length} />

      {/* Product receives the function to add to cart */}
      <ProductItem name="Cotton socks" onAddToCart={() => addToCart('Cotton socks')} />
    </div>
  );
}


/*================================================================================
  📌 LESSON 6: REACT ROUTER (MULTI-PAGE APPS)
==================================================================================
  Goal: Switching pages (Home, Checkout, Orders) WITHOUT reloading the browser.
================================================================================*/

import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Home Page</h2>
      {/* Link changes the URL without reloading! */}
      <Link to="/checkout">Go to Checkout</Link>
      <br />
      {/* Programmatic navigation (e.g. after clicking a button): */}
      <button onClick={() => navigate('/orders')}>View My Orders</button>
    </div>
  );
}

function CheckoutPage() {
  return <h2>Checkout Page</h2>;
}

// Reading URL parameters (e.g. /product/123):
function ProductPage() {
  const { id } = useParams(); // Gets the '123' from the URL!
  return <h2>Product Details for Product #{id}</h2>;
}

function Lesson6() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        {/* Dynamic Route: :id can be any number/id */}
        <Route path="/product/:id" element={<ProductPage />} />
      </Routes>
    </BrowserRouter>
  );
}


/*================================================================================
  📌 LESSON 7: BACKEND INTEGRATION & `useEffect`
==================================================================================
  Goal: Load data from a backend server when the page opens.
================================================================================*/

import axios from 'axios';

function Lesson7() {
  const [products, setProducts] = useState([]);

  // `useEffect` runs code automatically when the page first loads!
  useEffect(() => {
    // 1. Fetch data from the backend:
    axios.get('https://supersimpledev.com/api/products')
      .then((response) => {
        // 2. Save products in state:
        setProducts(response.data);
      });
  }, []); // 👈 The empty array [] means: "Only run ONCE when page opens"!

  return (
    <div>
      <h2>Products from Backend</h2>
      {products.map((product) => (
        <p key={product.id}>{product.name} - ${product.price}</p>
      ))}
    </div>
  );
}


/*================================================================================
  📌 LESSON 8: FULL-STACK SHOPPING CART
==================================================================================
  Goal: Complete Amazon shopping cart logic (Add, update quantity, remove).
================================================================================*/

function Lesson8() {
  const [cart, setCart] = useState([
    { productId: '1', quantity: 2 },
  ]);

  // 1. Add to cart (or increase quantity if already in cart):
  function addToCart(productId) {
    const matchingItem = cart.find((item) => item.productId === productId);

    if (matchingItem) {
      // Item already in cart: increase its quantity:
      matchingItem.quantity += 1;
      setCart([...cart]); // Re-save copy of cart so React re-renders!
    } else {
      // New item: add to cart with quantity 1:
      setCart([...cart, { productId, quantity: 1 }]);
    }
  }

  // 2. Remove from cart:
  function removeFromCart(productId) {
    const updatedCart = cart.filter((item) => item.productId !== productId);
    setCart(updatedCart);
  }

  return (
    <div>
      <h2>Shopping Cart ({cart.length} items)</h2>
      <button onClick={() => addToCart('1')}>Add Socks</button>
      <button onClick={() => addToCart('2')}>Add Shirt</button>

      <ul>
        {cart.map((item) => (
          <li key={item.productId}>
            Product ID: {item.productId} | Qty: {item.quantity}
            <button onClick={() => removeFromCart(item.productId)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}


/*================================================================================
  📌 LESSON 9: TESTING WITH VITEST & REACT TESTING LIBRARY
==================================================================================
  Goal: Automatically test that your buttons work and text shows up correctly.
================================================================================*/

/*
// Example test file: App.test.jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('adds item to cart when clicked', async () => {
  // 1. Render component:
  render(<App />);

  // 2. Check if product is on screen:
  expect(screen.getByText('Cotton socks')).toBeInTheDocument();

  // 3. Find the button and click it:
  const button = screen.getByText('Add to Cart');
  await userEvent.click(button);

  // 4. Verify cart updated to 1:
  expect(screen.getByText('Cart: 1')).toBeInTheDocument();
});
*/


/*================================================================================
  📌 LESSON 10: DEPLOYING TO THE INTERNET
==================================================================================
  Goal: Build your project and put it on a real website.
================================================================================*/

// 1. Environment variables (.env file):
// In development: VITE_BACKEND_URL=http://localhost:5000
// In production:  VITE_BACKEND_URL=https://my-api.com
// How to use in code:
const backendUrl = import.meta.env.VITE_BACKEND_URL;

// 2. Terminal commands to build:
// npm run build  --> Compiles all React files into pure HTML/CSS/JS inside a `/dist` folder.
// npm run preview --> Tests the production `/dist` folder on your laptop.
// Then you just upload `/dist` to AWS, Vercel, or Netlify!

export default function App() {
  return <h1>Simple React Masterclass Complete!</h1>;
}
