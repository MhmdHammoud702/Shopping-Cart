import React, { useState, useEffect } from 'react';

export const Cart = ({ img, name, price,CartProducts, setCartProduct }) => {
    
  const [quantity, setQuantity] = useState(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = storedCart.find(p => p.name === name);
    return product ? product.quantity : 1;
  });

const [total, setTotal] = useState(quantity * price);
  
 useEffect(() => {
  const productInCart = CartProducts.find(p => p.name === name);

  if (productInCart) {
    setQuantity(productInCart.quantity);
    setTotal(productInCart.quantity * price); // recalc total
  } else {
    setQuantity(0);
    setTotal(0);
  }
  }, [CartProducts, name, price]);



  const updateQuantity = (newQty) => {
    setQuantity(newQty);
    setTotal(newQty * price);

    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    const updatedCart = storedCart.map(product =>
      product.name === name ? { ...product, quantity: newQty } : product
    );

    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCartProduct(updatedCart);
  };

  const increment = () => updateQuantity(quantity + 1);
  const decrement = () => updateQuantity(quantity > 1 ? quantity - 1 : 1);

  const removeFromCart = () => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    const updatedCart = storedCart.filter(product => product.name !== name);

    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCartProduct(updatedCart);
    setQuantity(0);
    setTotal(0);
  };

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = storedCart.find(p => p.name === name);
    if (product) {
      setQuantity(product.quantity);
      setTotal(product.quantity * price);
    }
  }, [ name, price]);

  return (
    <div className="bg-blue-950 w-full md:w-[500px] max-w-full p-6 md:p-10 border-b-amber-50 border-b-4 text-amber-50 rounded-lg">
  <div className="flex flex-col md:flex-row items-center sm:items-start gap-6">
    {/* Image */}
    <img src={img} className="w-[100px] h-[150px] md:w-[150px] md:h-[200px]  object-cover" alt={name} />

    {/* Details */}
    <div className="flex flex-col justify-center gap-3 text-center sm:text-left">
      <p className="sm:text-xl md:text-2xl font-semibold">{name}</p>
      <p className="text-lg sm:text-xl">Price: ${total.toFixed(2)}</p>

      {/* Quantity Controls */}
      <div className="flex gap-2 items-center justify-center sm:justify-start">
        <button
          className="sm:text-xl md:text-2xl flex items-center justify-center bg-amber-50 rounded-full text-blue-950 w-5 h-5  md:w-7  md:h-7 pb-1"
          onClick={decrement}
        >
          -
        </button>
        <div className="font-bold text-center w-7 h-5 md:w-10 md:h-7 flex items-center justify-center rounded bg-amber-50 text-blue-950">
          {quantity}
        </div>
        <button
          className="text-xl md:text-2xl flex items-center justify-center bg-amber-50 rounded-full pb-1 text-blue-950 w-5 h-5  md:w-7  md:h-7"
          onClick={increment}
        >
          +
        </button>
      </div>
    </div>
  </div>
  {/* Remove Button */}
  <div className='w-full flex justify-center pt-3'>
      <button
        className="bg-amber-50 text-blue-950 w-full sm:w-auto px-4 py-2 text-sm md:text-xl rounded cursor-pointer font-medium mt-3"
        onClick={removeFromCart}
      >
        Remove From Cart
      </button>
  </div>
</div>

  );
};
