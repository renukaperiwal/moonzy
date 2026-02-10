import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Plus, Minus, ShoppingBag } from "lucide-react";
import { products } from "../data";
import { useCartStore } from "../store";
import { toast } from "sonner";

export const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center text-white">
        <div className="text-center">
           <h2 className="text-4xl font-black mb-4">404</h2>
           <p className="mb-8 text-stone-400">Snack not found.</p>
           <Link to="/shop" className="underline hover:text-accent-pink">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`Added ${product.name} to cart`);
  };

  return (
    <div className="bg-stone-950 min-h-screen pt-32 pb-20 relative overflow-hidden">
      {/* Background Accent */}
      <div 
        className="absolute top-0 right-0 w-[50%] h-screen blur-[150px] opacity-10 pointer-events-none"
        style={{ backgroundColor: product.accentColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Link to="/shop" className="inline-flex items-center text-stone-400 hover:text-white mb-12 transition-colors">
          <ArrowLeft size={20} className="mr-2" /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
             <div className="aspect-square flex items-center justify-center bg-white/5 rounded-3xl border border-white/10 p-12">
               <img 
                 src={product.image} 
                 alt={product.name} 
                 className="w-full h-full object-contain drop-shadow-2xl"
               />
             </div>
             {/* Floating Flavor Profile Badge */}
             <div className="absolute -bottom-6 -right-6 bg-white text-stone-950 px-6 py-4 rounded-xl shadow-xl rotate-3">
               <span className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1">Flavor Profile</span>
               <span className="block text-xl font-black">{product.flavorProfile}</span>
             </div>
          </motion.div>

          {/* Details */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-6">
               <span className="bg-accent-pink/20 text-accent-pink px-4 py-1 rounded-full text-sm font-bold border border-accent-pink/20">
                  {product.category}
               </span>
               <span className="text-stone-400 text-sm">In Stock</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
              {product.name}
            </h1>
            
            <p className="text-2xl text-white font-bold mb-8">
              {product.price} <span className="text-base font-normal text-stone-500 ml-2">/ pack</span>
            </p>
            
            <div className="prose prose-invert prose-lg text-stone-300 mb-10">
               <p>{product.description}</p>
               <p>Perfect for late night gaming sessions, movie marathons, or just because you're awake and hungry.</p>
            </div>

            <div className="flex gap-4">
               <button 
                 onClick={handleAddToCart}
                 className="flex-1 bg-white text-stone-950 h-14 rounded-full font-black text-lg hover:bg-accent-pink hover:text-white transition-all flex items-center justify-center gap-2 group"
               >
                  <ShoppingBag className="group-hover:animate-bounce" /> Add to Stash
               </button>
            </div>
            
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
               <div>
                  <h4 className="font-bold text-white mb-1">Gluten Free</h4>
                  <p className="text-xs text-stone-500">Safe for everyone</p>
               </div>
               <div>
                  <h4 className="font-bold text-white mb-1">Baked not Fried</h4>
                  <p className="text-xs text-stone-500">Healthy crunch</p>
               </div>
               <div>
                  <h4 className="font-bold text-white mb-1">No Preservatives</h4>
                  <p className="text-xs text-stone-500">All natural</p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
