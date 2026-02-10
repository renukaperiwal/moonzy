import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useCartStore } from "../store";

export const Cart = () => {
  const { items, updateQuantity, removeItem, itemCount } = useCartStore();
  const navigate = useNavigate();

  const total = items.length; // Just item count for now, or calculate price if needed.
  // We'll just show the list.

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-stone-950 pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 rounded-full bg-stone-900 flex items-center justify-center mb-6">
           <div className="w-12 h-12 border-2 border-stone-700 rounded-full" />
        </div>
        <h2 className="text-3xl font-black text-white mb-4">Your stash is empty</h2>
        <p className="text-stone-400 mb-8 max-w-md">Looks like you haven't added any midnight snacks yet.</p>
        <Link 
          to="/shop" 
          className="bg-white text-stone-950 px-8 py-3 rounded-full font-bold hover:bg-accent-pink hover:text-white transition-all"
        >
          Start Snacking
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-stone-950 min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-12">YOUR STASH ({itemCount()})</h1>

        <div className="bg-stone-900 rounded-2xl border border-white/5 overflow-hidden mb-12">
           {items.map((item) => (
             <div key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-6 border-b border-white/5 last:border-0">
                <div className="w-24 h-24 bg-stone-950 rounded-lg flex-shrink-0 p-2">
                   <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                </div>
                
                <div className="flex-grow text-center sm:text-left">
                   <h3 className="text-xl font-bold text-white">{item.name}</h3>
                   <p className="text-stone-400 text-sm">{item.category}</p>
                </div>

                <div className="flex items-center gap-4 bg-stone-950 rounded-full px-2 py-1 border border-white/10">
                   <button 
                     onClick={() => updateQuantity(item.id, item.quantity - 1)}
                     className="p-2 text-stone-400 hover:text-white transition-colors"
                   >
                     <Minus size={16} />
                   </button>
                   <span className="text-white font-bold w-4 text-center">{item.quantity}</span>
                   <button 
                     onClick={() => updateQuantity(item.id, item.quantity + 1)}
                     className="p-2 text-stone-400 hover:text-white transition-colors"
                   >
                     <Plus size={16} />
                   </button>
                </div>

                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-3 text-stone-500 hover:text-red-500 transition-colors"
                  title="Remove item"
                >
                   <Trash2 size={20} />
                </button>
             </div>
           ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center bg-stone-900 p-8 rounded-2xl border border-white/5">
           <div className="mb-6 md:mb-0 text-center md:text-left">
              <h3 className="text-xl font-bold text-white mb-2">Ready to order?</h3>
              <p className="text-stone-400 text-sm">We'll process your order via our team.</p>
           </div>
           
           <button
             onClick={() => navigate("/contact")}
             className="bg-accent-pink text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black transition-all flex items-center gap-2"
           >
             Contact to Place Order <ArrowRight size={20} />
           </button>
        </div>
      </div>
    </div>
  );
};
