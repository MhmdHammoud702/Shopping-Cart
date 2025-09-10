import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";
import Product from "../Product/Product";
import { motion  ,AnimatePresence} from "framer-motion";
import {
  HowToBe,
  ShutterIsland,
  WhenBodySaysNo,
  KillingFloor,
  ItEndsWithUs,
  ItStartWithUs,
  HarryPotter,
  Murdle,
  Power,
} from "../Photos/photos.js";
import { Cart } from "../Cart/Cart";

export const Home = () => {
  const [cart, showCart] = useState(false);

  const [CartProducts, setCartProduct] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // total cart price
  const total = CartProducts.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // count of cart items
  const count = CartProducts.length;

  const Products = [
    { name: "How to Be Your Own Therapist", image: HowToBe, price: 5.99 },
    { name: "Harry Potter", image: HarryPotter, price: 9.99 },
    { name: "It Ends With Us", image: ItEndsWithUs, price: 7.49 },
    { name: "It Starts With Us", image: ItStartWithUs, price: 6.99 },
    { name: "Killing Floor", image: KillingFloor, price: 8.5 },
    { name: "Murdle", image: Murdle, price: 4.99 },
    { name: "Power", image: Power, price: 10.0 },
    { name: "Shutter Island", image: ShutterIsland, price: 7.99 },
    { name: "When the Body Says No", image: WhenBodySaysNo, price: 6.49 },
  ];

  return (
    <main className="relative">
      {/* Navbar */}
      <Navbar count={count} cart={cart} showCart={showCart} />

      {/* Product Grid */}
      <div className="pt-40 px-7 lg:px-10 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-y-6 gap-x-8 lg:gap-y-7 lg:gap-x-4 place-items-center">
        {Products.map((product, index) => (
          <Product
            key={index}
            setCartProduct={setCartProduct}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
      {cart && count !== 0 && (
        <motion.div initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ duration: 0.3 }}  className="fixed top-0 left-0  w-[200px] md:w-[350px] lg:w-[400px] h-full bg-amber-100 shadow-lg z-50 flex flex-col">
          {/* Close Button */}
          <div className="flex  justify-center w-full p-5 bg-blue-950 text-amber-50 text-3xl">
            <button className="cursor-pointer bg-amber-50 text-xl py-2 px-4 rounded-xl text-blue-950" onClick={() => showCart(!cart)}>
              Close Cart 
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {CartProducts.map((item, index) => (
              <Cart
                key={index}
                img={item.image}
                name={item.name}
                price={item.price}
                CartProducts={CartProducts}
                setCartProduct={setCartProduct}
              />
            ))}
          </div>

          {/* Cart Footer */}
          <div className="p-4 border-t border-blue-950 bg-amber-200">
            <p className="text-xl pb-2">Total: ${total.toFixed(2)}</p>
            <button className="bg-blue-950 text-amber-50 px-3 py-2 w-full rounded">
              Proceed To Checkout
            </button>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </main>
  );
};
