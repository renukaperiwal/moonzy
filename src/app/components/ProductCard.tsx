import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { Product } from "../data";
import { useCartStore } from "../store";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation if clicking the button
    e.stopPropagation();
    addItem(product);
    toast.success(`Added ${product.name} to cart`);
  };

  return (
    <Link to={`/product/${product.id}`} className="block group h-full">
      <motion.div
        whileHover={{ y: -8 }}
        className="bg-stone-900 rounded-2xl overflow-hidden h-full flex flex-col border border-white/5 transition-colors hover:border-white/20 relative"
      >
        {/* Image Container with Accent Background */}
        <div 
          className="aspect-[4/5] relative overflow-hidden flex items-center justify-center p-8"
          style={{ backgroundColor: `${product.accentColor}10` }} // 10% opacity hex
        >
          {/* Decorative Circle */}
          <div 
             className="absolute w-48 h-48 rounded-full blur-3xl opacity-20 transition-all duration-700 group-hover:opacity-40 group-hover:scale-125"
             style={{ backgroundColor: product.accentColor }}
          />
          
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain drop-shadow-2xl z-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
          />
          
          <div className="absolute top-4 right-4 z-20">
             <span className="bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/10">
               {product.category}
             </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <div className="mb-2">
            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-accent-pink transition-colors">
              {product.name}
            </h3>
            <p className="text-stone-400 text-sm line-clamp-2">
              {product.description}
            </p>
          </div>
          
          <div className="mt-auto flex items-center justify-between pt-4">
             <span className="text-lg font-bold text-white">{product.price}</span>
             
             <button
                onClick={handleAddToCart}
                className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-accent-pink hover:text-white transition-all transform hover:scale-110 active:scale-95"
             >
               <Plus size={20} />
             </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
