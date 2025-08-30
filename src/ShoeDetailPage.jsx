import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import zapato from './assets/zapato.png'
import zapato1 from './assets/zapato1.png'
import zapato2 from './assets/zapato2.png'
import zapato3 from './assets/zapato3.png'

const shoes = [
  {
    id: 1,
    name: 'Air Max 97',
    price: '$20.99',
    originalPrice: '$23.99',
    discount: '10% OFF',
    image: zapato,
    colors: ['#FF4444', '#FFD700', '#000000', '#FFFFFF'],
    colorNames: ['red', 'yellow', 'black', 'white'],
    sizes: ['UK 5', 'UK 7', 'UK 8', 'UK 9'],
    category: 'Running'
  },
  {
    id: 2,
    name: 'React Presto',
    price: '$25.99',
    originalPrice: '$28.99',
    discount: '10% OFF',
    image: zapato1,
    colors: ['#FF4444', '#4169E1', '#FFFFFF'],
    colorNames: ['red', 'blue', 'white'],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 10'],
    category: 'Running'
  },
  {
    id: 3,
    name: 'Air Force 1',
    price: '$18.99',
    originalPrice: '$21.99',
    discount: '15% OFF',
    image: zapato2,
    colors: ['#4169E1', '#FFFFFF', '#000000'],
    colorNames: ['blue', 'white', 'black'],
    sizes: ['UK 5', 'UK 7', 'UK 9', 'UK 11'],
    category: 'Sneakers'
  },
  {
    id: 4,
    name: 'Jordan Retro',
    price: '$35.99',
    originalPrice: '$39.99',
    discount: '10% OFF',
    image: zapato3,
    colors: ['#FFFFFF', '#FF4444', '#000000'],
    colorNames: ['white', 'red', 'black'],
    sizes: ['UK 6', 'UK 8', 'UK 9', 'UK 10'],
    category: 'Sneakers'
  },
];

function ShoeDetailPage() {
  const { id } = useParams();
  const shoe = shoes.find((s) => s.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleAddToCart = () => {
    setIsAddingToCart(true);
    setTimeout(() => {
      setIsAddingToCart(false);
      // Aquí puedes agregar la lógica para añadir al carrito
    }, 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen max-w-sm mx-auto relative">
      {/* Status Bar */}
      <div className="flex justify-between items-center px-4 py-3 text-sm font-medium">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          </div>
          <svg className="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M2 17h20v2H2zm1.15-4.05L4 11.47l.85 1.48L5.8 12l-.65-1.05zM11.1 5.9L12 4.42l.9 1.48L13.8 5l-.7-1.1zM2 3h20v2H2z"/>
          </svg>
          <div className="w-6 h-3 border border-black rounded-sm">
            <div className="w-4 h-full bg-black rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center px-4 py-4">
        <Link to="/" className="p-2 hover:bg-gray-200 rounded-full transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <h1 className="font-bold text-lg">{shoe.name}</h1>
        <button className="p-2 hover:bg-gray-200 rounded-full transition relative">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z" />
          </svg>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            2
          </div>
        </button>
      </div>

      {/* Main Shoe Image with 3D effect */}
      <div className="relative px-4 mb-8">
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-8 shadow-lg relative overflow-hidden">
          {/* Background geometric shapes */}
          <div className="absolute top-4 right-4 w-20 h-20 bg-white/30 rounded-full blur-xl"></div>
          <div className="absolute bottom-6 left-6 w-16 h-16 bg-gray-300/40 rounded-lg rotate-45"></div>
          
          <div className="flex justify-center items-center h-64 relative">
            <img
              src={shoe.image}
              alt={shoe.name}
              className="w-72 h-auto object-contain transform hover:scale-105 transition-transform duration-300 filter drop-shadow-2xl"
              style={{ transform: 'rotate(-15deg)' }}
            />
          </div>
          
          {/* Favorite button */}
          <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4">
        {/* Sizes */}
        <div className="mb-6">
          <h2 className="font-bold text-lg mb-3">Size</h2>
          <div className="grid grid-cols-4 gap-3">
            {shoe.sizes.map((size, index) => (
              <button
                key={index}
                onClick={() => setSelectedSize(size)}
                className={`py-3 px-2 rounded-xl text-sm font-medium transition-all ${
                  selectedSize === size
                    ? 'bg-black text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div className="mb-6">
          <h2 className="font-bold text-lg mb-3">Colour</h2>
          <div className="flex gap-4">
            {shoe.colors.map((color, index) => (
              <button
                key={index}
                onClick={() => setSelectedColor(index)}
                className={`w-10 h-10 rounded-full border-2 transition-all ${
                  selectedColor === index
                    ? 'border-gray-800 scale-110 shadow-lg'
                    : 'border-gray-300 hover:border-gray-500'
                }`}
                style={{ backgroundColor: color }}
              >
                {color === '#FFFFFF' && (
                  <div className="w-full h-full rounded-full border border-gray-200"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="mb-8">
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-3xl font-bold text-gray-900">{shoe.price}</span>
            <span className="text-lg text-gray-500 line-through">{shoe.originalPrice}</span>
          </div>
          <span className="text-red-500 font-medium">{shoe.discount}</span>
        </div>
      </div>

      {/* Swipe to add section */}
      <div className="px-4 pb-6">
        <div className="text-center mb-4">
          <p className="text-gray-600 text-sm">Swipe down to add</p>
        </div>
        
        {/* Add to Cart Button with Nike box animation */}
        <div className="relative">
          <button
            onClick={handleAddToCart}
            disabled={isAddingToCart}
            className={`w-full bg-black text-white py-4 rounded-full font-medium text-lg transition-all ${
              isAddingToCart 
                ? 'scale-95 opacity-80' 
                : 'hover:bg-gray-800 hover:scale-105 active:scale-95'
            }`}
          >
            {isAddingToCart ? (
              <div className="flex items-center justify-center gap-3">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Adding to cart...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z" />
                </svg>
                Add to Cart
              </div>
            )}
          </button>

          {/* Nike box illustration */}
          {!isAddingToCart && (
            <div className="mt-6 flex justify-center">
              <div className="relative">
                {/* Box */}
                <div className="w-24 h-16 bg-gradient-to-b from-orange-400 to-red-500 rounded-lg shadow-lg transform perspective-1000 rotate-x-12">
                  {/* Nike swoosh */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white font-bold text-sm transform -rotate-12">NIKE</div>
                  </div>
                  {/* Box lid */}
                  <div className="absolute -top-1 left-0 w-full h-2 bg-gradient-to-b from-orange-300 to-orange-400 rounded-t-lg"></div>
                </div>
                
                {/* Down arrow */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ShoeDetailPage;