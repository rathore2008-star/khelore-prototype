import React, { useState } from 'react';

const PRODUCTS = [
  { id:1, category:'Cricket', name:'Premium Cricket Bat', brand:'SG', day:100, month:2000 },
  { id:2, category:'Football', name:'Match Football (Size 5)', brand:'Nivia', day:80, month:1500 },
  { id:3, category:'Badminton', name:'Yonex Racket', brand:'Yonex', day:70, month:1200 },
  { id:4, category:'Tennis', name:'Carbon Tennis Racket', brand:'Head', day:120, month:2500 },
  { id:5, category:'Sportswear', name:'Match Jersey', brand:'Khelore', day:50, month:800 },
];

export default function App(){
  const [view, setView] = useState('home');
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState('All');

  const filtered = PRODUCTS.filter(p => category === 'All' || p.category === category);

  function addToCart(p, duration='day'){
    setCart(s => [...s, {...p, duration}]);
  }
  function subtotal(){ return cart.reduce((s,it)=> s + (it.duration==='day'? it.day: it.month),0);}

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold text-blue-600">Khelore</div>
            <div className="text-xs text-gray-500">Khelna Hai Bass Kaam</div>
          </div>
          <nav className="flex gap-4">
            <button onClick={()=>setView('home')} className="text-sm">Home</button>
            <button onClick={()=>setView('browse')} className="text-sm">Browse</button>
            <button onClick={()=>setView('subscription')} className="text-sm">Subscription</button>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {view==='home' && (
          <section className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl font-extrabold">Khelore</h1>
              <p className="mt-3 text-gray-700">Rent premium sports equipment by day or month. Doorstep delivery and flexible subscriptions.</p>
              <div className="mt-6 flex gap-3">
                <button onClick={()=>setView('browse')} className="px-4 py-2 bg-blue-600 text-white rounded">Rent Now</button>
                <button onClick={()=>setView('subscription')} className="px-4 py-2 border border-blue-600 text-blue-600 rounded">Subscription</button>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold mb-4">Popular Equipment</h3>
              {PRODUCTS.slice(0,3).map(p=>(
                <div key={p.id} className="flex justify-between items-center mb-3">
                  <div>
                    <div className="text-sm text-gray-500">{p.category} • {p.brand}</div>
                    <div className="font-medium">{p.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">₹{p.day}/day</div>
                    <div className="text-xs text-gray-500">₹{p.month}/month</div>
                    <button onClick={()=>addToCart(p,'day')} className="mt-2 px-3 py-1 bg-blue-600 text-white rounded text-sm">Rent</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {view==='browse' && (
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Browse Equipment</h2>
              <select value={category} onChange={e=>setCategory(e.target.value)} className="border px-3 py-2 rounded">
                <option>All</option>
                <option>Cricket</option>
                <option>Football</option>
                <option>Badminton</option>
                <option>Tennis</option>
                <option>Sportswear</option>
              </select>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {filtered.map(p=>(
                <div key={p.id} className="bg-white p-4 rounded-lg shadow">
                  <div className="h-24 bg-blue-50 flex items-center justify-center rounded">{p.category}</div>
                  <h3 className="mt-3 font-semibold">{p.name}</h3>
                  <div className="text-sm text-gray-500">Brand: {p.brand}</div>
                  <div className="mt-3 flex justify-between items-center">
                    <div>
                      <div className="text-sm">₹{p.day}/day</div>
                      <div className="text-xs text-gray-500">₹{p.month}/month</div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button onClick={()=>addToCart(p,'day')} className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Rent Day</button>
                      <button onClick={()=>addToCart(p,'month')} className="px-3 py-1 border border-blue-600 text-blue-600 rounded text-sm">Rent Month</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {view==='subscription' && (
          <section>
            <h2 className="text-2xl font-bold mb-4">Subscription Plan</h2>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-3xl font-extrabold">₹5,000 / month</h3>
              <p className="mt-2 text-gray-600">Rent any four pieces of equipment across sports for a month. Free delivery & exchange options included.</p>
            </div>
          </section>
        )}

        <footer className="mt-12 text-gray-500 text-sm">© Khelore</footer>
      </main>
    </div>
  );
}
