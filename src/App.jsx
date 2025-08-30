import { useState } from 'react'
import barra from './assets/barra.png'
import zapato4 from './assets/zapato4.png'
import zapato from './assets/zapato.png'
import zapato1 from './assets/zapato1.png'
import zapato2 from './assets/zapato2.png'
import zapato3 from './assets/zapato3.png'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ShoeDetailPage from "./ShoeDetailPage";
import './App.css'

// Componente Home inline
function Home() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Running', 'Sneakers', 'Formal', 'Casual'];
  
  const shoes = [
    {
      id: 1,
      name: 'Air Max 97',
      price: '$20.99',
      image: zapato,
      colors: ['yellow', 'black', 'white'],
      category: 'Running'
    },
    {
      id: 2,
      name: 'React Presto',
      price: '$25.99',
      image: zapato1,
      colors: ['red', 'blue', 'white'],
      category: 'Running'
    },
    {
      id: 3,
      name: 'Air Force 1',
      price: '$18.99',
      image: zapato2,
      colors: ['blue', 'white', 'black'],
      category: 'Sneakers'
    },
    {
      id: 4,
      name: 'Jordan Retro',
      price: '$35.99',
      image: zapato3,
      colors: ['white', 'red', 'black'],
      category: 'Sneakers'
    },
  ];

  const filteredShoes = activeCategory === 'All' 
    ? shoes 
    : shoes.filter(shoe => shoe.category === activeCategory);

  return (
    <div className="bg-gray-50 min-h-screen max-w-sm mx-auto relative">
      <header>
        <img src={barra} alt="#" />
        <div className='flex justify-between items-center px-4 pb-6 mt-6'>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z" />
          </svg>
        </div>
      </header>  

      {/* Promo Banner */}
      <section className="mx-4 mb-6 bg-gradient-to-r from-gray-200 to-gray-100 rounded-2xl p-6 overflow-hidden flex">
        <div className="z-10 div-promo">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">20% Discount</h2>
          <p className="text-gray-600 mb-4">on your first purchase</p>
          <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-medium">Shop now</button>
        </div>
        <img className='zapato' src={zapato4} alt="#" />
      </section>

      {/* Pagination dots */}
      <div className="flex justify-center gap-2 mb-6">
        <div className="w-2 h-2 bg-black rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
      </div>

      {/* Categories */}
      <div className="px-4 mb-6">
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === category
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 pb-20 h-[400px] overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          {filteredShoes.map((shoe) => (
            <Link key={shoe.id} to={`/product/${shoe.id}`}>
              <div className="div-main cursor-pointer">
                {/* Product Image */}
                <div className="bg-gray-100 rounded-xl h-32 mb-3 flex items-center justify-center text-4xl relative overflow-hidden div-container">
                  <img src={shoe.image} alt={shoe.name} className="h-full object-contain" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 rounded-xl"></div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{shoe.name}</h3>
                    <p className="text-lg font-bold text-gray-900 mt-1">{shoe.price}</p>
                  </div>
                  <button className="p-1">
                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="flex justify-around items-center py-3">
          <button className="p-2">
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </button>
          <button className="p-2">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
          <button className="p-2">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.868 19.462A17.568 17.568 0 003 12C3 8.686 5.686 6 9 6h1m-1 7v2a4 4 0 004 4h1m5-1.683A8.962 8.962 0 0121 12c0-2.485-.5-4.851-1.406-7.014" />
            </svg>
          </button>
          <button className="p-2">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ShoeDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App