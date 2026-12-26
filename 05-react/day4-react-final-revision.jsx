/*********************************************************************************
 *
 *   ██████╗  █████╗ ██╗   ██╗    ██╗  ██╗    ██████╗ ███████╗ █████╗  ██████╗████████╗
 *   ██╔══██╗██╔══██╗╚██╗ ██╔╝    ██║  ██║    ██╔══██╗██╔════╝██╔══██╗██╔════╝╚══██╔══╝
 *   ██║  ██║███████║ ╚████╔╝     ███████║    ██████╔╝█████╗  ███████║██║        ██║   
 *   ██║  ██║██╔══██║  ╚██╔╝      ╚════██║    ██╔══██╗██╔══╝  ██╔══██║██║        ██║   
 *   ██████╔╝██║  ██║   ██║            ██║    ██║  ██║███████╗██║  ██║╚██████╗   ██║   
 *   ╚═════╝ ╚═╝  ╚═╝   ╚═╝            ╚═╝    ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝   ╚═╝   
 *
 *       >>> DAY 4 REVISION: ADVANCED ARCHITECTURE, TESTING & TYPESCRIPT (LESSONS 07 - 11) <<<
 *       >>> SIMON'S SIMPLE STYLE: ULTRA-CONCISE, PURE SYNTAX, ZERO CONFUSION <<<
 *
 *********************************************************************************/

import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

/*================================================================================
  📌 TOPIC 1: THE `loadCart` PATTERN & FULL-STACK DATA FLOW (Ecommerce Project)
==================================================================================
  Goal: How a real full-stack React app talks to a backend and stays in sync.
================================================================================*/

// 1. App.jsx (The Boss Component):
// Holds the cart state and the `loadCart` function.
export function EcommerceApp() {
  const [cart, setCart] = useState([]);

  // Reusable function to fetch the latest cart from backend:
  async function loadCart() {
    const response = await axios.get('/api/cart');
    setCart(response.data);
  }

  // Load cart once when website opens:
  useEffect(() => {
    loadCart();
  }, []);

  return (
    <div>
      <Header cart={cart} />
      {/* Pass loadCart so the button can refresh the cart after adding! */}
      <ProductItem productId="1" loadCart={loadCart} />
      <CheckoutPage cart={cart} loadCart={loadCart} />
    </div>
  );
}

// 2. ProductItem.jsx (Child Component Adding to Cart):
function ProductItem({ productId, loadCart }) {
  async function handleAddToCart() {
    // 1. Tell backend to add item:
    await axios.post('/api/cart', { productId, quantity: 1 });
    // 2. Call loadCart() to refresh header count immediately!
    await loadCart();
  }

  return <button onClick={handleAddToCart}>Add to Cart</button>;
}

// 3. CheckoutPage.jsx (Re-calculating when cart changes):
function CheckoutPage({ cart, loadCart }) {
  const [paymentSummary, setPaymentSummary] = useState(null);

  // Whenever `cart` changes, re-fetch checkout calculations!
  useEffect(() => {
    async function fetchSummary() {
      const response = await axios.get('/api/payment-summary');
      setPaymentSummary(response.data);
    }
    fetchSummary();
  }, [cart]); // 👈 Re-runs every time cart updates!

  async function deleteItem(productId) {
    await axios.delete(`/api/cart/${productId}`);
    await loadCart(); // Refresh cart!
  }

  return <div>Checkout Items: {cart.length}</div>;
}


/*================================================================================
  📌 TOPIC 2: CHATBOT ARCHITECTURE & AUTO-SCROLL (Chatbot Project)
==================================================================================
  Goal: Handling Enter key, sending messages, and auto-scrolling to the bottom.
================================================================================*/

export function Chatbot() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! How can I help you?', sender: 'robot' }
  ]);
  const [inputText, setInputText] = useState('');

  // Ref to the scrollable chat container:
  const chatMessagesRef = useRef(null);

  // Auto-scroll to bottom whenever a new message is added:
  useEffect(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, [messages]); // 👈 Runs every time `messages` array changes!

  function handleSendMessage() {
    if (!inputText.trim()) return;

    // 1. Add user message:
    const newMessages = [
      ...messages,
      { id: Date.now(), text: inputText, sender: 'user' }
    ];
    setMessages(newMessages);
    setInputText('');

    // 2. Simulate robot reply after 1 second:
    setTimeout(() => {
      setMessages([
        ...newMessages,
        { id: Date.now() + 1, text: 'I am a simple AI bot!', sender: 'robot' }
      ]);
    }, 1000);
  }

  return (
    <div>
      {/* Scrollable message box: */}
      <div ref={chatMessagesRef} style={{ height: '300px', overflowY: 'auto' }}>
        {messages.map((msg) => (
          <p key={msg.id} style={{ color: msg.sender === 'user' ? 'blue' : 'green' }}>
            {msg.text}
          </p>
        ))}
      </div>

      {/* Input box with Enter key support: */}
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleSendMessage();
        }}
        placeholder="Type a message..."
      />
      <button onClick={handleSendMessage}>Send</button>
    </div>
  );
}


/*================================================================================
  📌 TOPIC 3: TESTING COMPONENTS (Vitest & React Testing Library)
==================================================================================
  Goal: How to test components and mock backend API calls.
================================================================================*/

/*
// File: Product.test.jsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { ProductItem } from './ProductItem';

// 1. Mock axios so tests don't make real network requests:
vi.mock('axios');

describe('ProductItem component', () => {
  let loadCartMock;

  beforeEach(() => {
    // Create a fake loadCart function to see if it gets called:
    loadCartMock = vi.fn();
  });

  it('renders product details and calls loadCart on click', async () => {
    // 2. Render component into fake DOM:
    render(<ProductItem productId="1" loadCart={loadCartMock} />);

    // 3. Check button is on screen:
    const button = screen.getByText('Add to Cart');
    expect(button).toBeInTheDocument();

    // 4. Simulate user click:
    await userEvent.click(button);

    // 5. Verify axios.post was called with the right data:
    expect(axios.post).toHaveBeenCalledWith('/api/cart', {
      productId: '1',
      quantity: 1
    });

    // 6. Verify loadCart was called:
    expect(loadCartMock).toHaveBeenCalled();
  });
});
*/


/*================================================================================
  📌 TOPIC 4: LESSON 11 - REACT WITH TYPESCRIPT (.tsx)
==================================================================================
  Goal: Adding Types to React components so you catch mistakes while typing!
================================================================================*/

// In TypeScript (.tsx), we define the "shape" of our props using `type`:

// 1. Typing Props:
type ProductProps = {
  name: string;
  price: number;
  isAvailable: boolean;
  onAddToCart: (productName: string) => void; // A function that takes a string
};

export function TSProductCard({ name, price, isAvailable, onAddToCart }: ProductProps) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Price: ${price.toFixed(2)}</p>
      {isAvailable ? <p>In Stock</p> : <p>Sold Out</p>}
      <button onClick={() => onAddToCart(name)}>Add</button>
    </div>
  );
}

// 2. Typing State:
// TypeScript usually figures out the type automatically:
// const [count, setCount] = useState(0); // count is automatically number!

// For arrays or objects, we give it a type:
type CartItem = {
  productId: string;
  quantity: number;
};

export function TSHeader() {
  // Tell React this state is an array of CartItem objects:
  const [cart, setCart] = useState<CartItem[]>([]);

  return <div>Cart count: {cart.length}</div>;
}

// 3. Typing Event Handlers:
function TSInputExample() {
  const [text, setText] = useState('');

  // Type for an input change event:
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setText(event.target.value);
  }

  return <input type="text" value={text} onChange={handleChange} />;
}

