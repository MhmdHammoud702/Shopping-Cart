import React, { useState } from 'react';

const Product = ({ image, name, price, setCartProduct }) => {
  const [count, setCount] = useState(1);

  const handleCount = (event) => {
    setCount(Number(event.target.value));
  };

  const handleAddToCart = () => {
    const parsedPrice = parseFloat(price); // Ensure price is number
    const newProduct = { name, image, price: parsedPrice, quantity: count };

    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingIndex = storedCart.findIndex((p) => p.name === name);

    let updatedCart;
    if (existingIndex !== -1) {
      // Increment quantity for existing product
      updatedCart = storedCart.map((p, index) =>
        index === existingIndex
          ? { ...p, quantity: p.quantity + count }
          : p
      );
    } else {
      updatedCart = [...storedCart, newProduct]; // Add new product
    }

    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCartProduct(updatedCart); // Update parent state
    setCount(1);
  };

  return (
    <div className="relative bg-amber-50 h-[425px] lg:h-[450px] inline-block border-1 border-blue-950">
      <div className="p-5 px-2">
        <div className="flex items-center justify-center">
          <img src={image} className="w-[150px] h-[225px] lg:w-[150px]" alt={name} />
        </div>
        <p className="text-center font-bold pt-4 pb-2 text-[18px] w-50">{name}</p>
        <p className="text-center font-semibold text-xl w-50">${price}</p>
        <div className="absolute lg:top-95 lg:left-7 top-92 left-7 flex items-center justify-center gap-2">
          <button
            className="bg-amber-300 h-10 font-sans rounded-xl font-semibold p-2 text-[18px] cursor-pointer"
            onClick={handleAddToCart}
          >
            Add To Cart
          </button>
          <input
            type="number"
            className="text-center w-10 h-10 rounded-xl bg-white"
            min={1}
            value={count}
            onChange={handleCount}
          />
        </div>
      </div>
    </div>
  );
};

export default Product;
