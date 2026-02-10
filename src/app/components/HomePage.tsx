import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Star, Moon } from "lucide-react";
import { products, blogPosts } from "../data";
import { ProductCard } from "./ProductCard";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const HeroCarousel = () => {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4000 })]);

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {products.map((product) => (
          <div key={product.id} className="flex-[0_0_100%] min-w-0 relative">
             <div className="flex flex-col md:flex-row items-center justify-center min-h-[60vh] px-4 md:px-20 gap-8">
                <div className="md:w-1/2 flex justify-center z-10">
                   <motion.img 
                      initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ duration: 0.8 }}
                      src={product.image} 
                      alt={product.name} 
                      className="max-h-[300px] md:max-h-[500px] object-contain drop-shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
                   />
                </div>
                <div className="md:w-1/2 text-center md:text-left z-10">
                   <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                   >
                     <span className="inline-block px-3 py-1 rounded-full border border-white/20 text-white text-sm mb-4 bg-white/5 backdrop-blur-sm">
                        {product.category}
                     </span>
                     <h2 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
                       {product.name}
                     </h2>
                     <p className="text-lg text-stone-300 mb-8 max-w-md">
                       {product.description}
                     </p>
                     <Link 
                       to={`/product/${product.id}`}
                       className="inline-flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-accent-pink hover:text-white transition-all transform hover:scale-105"
                     >
                       Taste the Night <ArrowRight size={20} />
                     </Link>
                   </motion.div>
                </div>
             </div>
             {/* Background glow matching product color */}
             <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] blur-[100px] opacity-20 -z-0"
                style={{ backgroundColor: product.accentColor }}
             />
          </div>
        ))}
      </div>
    </div>
  );
};

export const HomePage = () => {
  return (
    <div className="bg-stone-950 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
           <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[100px] rounded-full" />
           <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[100px] rounded-full" />
           <div className="absolute top-[20%] right-[10%] w-4 h-4 bg-yellow-400 rounded-full blur-[2px] animate-pulse" />
           <div className="absolute top-[40%] left-[20%] w-2 h-2 bg-white rounded-full blur-[1px] animate-pulse delay-700" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter">
              SNACK LIKE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                IT'S MIDNIGHT
              </span>
            </h1>
            <p className="text-xl text-stone-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Premium millet-based puffs and chips crafted for the late-night binge. 
              All the flavor, none of the guilt.
            </p>
          </motion.div>
        </div>

        <HeroCarousel />
      </section>

      {/* Why Millet / Late Night Section */}
      <section className="py-24 bg-stone-900 border-y border-white/5 relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
               <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1565281923295-fafb75ca754d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllbmRzJTIwbGF1Z2hpbmclMjBuaWdodCUyMHBhcnR5JTIwZGFyayUyMG1vb2R8ZW58MXx8fHwxNzcwNzQyNzcwfDA&ixlib=rb-4.1.0&q=80&w=1080" 
                    alt="Friends snacking" 
                    className="rounded-2xl rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl grayscale hover:grayscale-0"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-accent-yellow text-black p-6 rounded-xl rotate-6 shadow-xl max-w-xs hidden md:block">
                     <p className="font-bold text-lg">"Finally, a snack that gets my 2AM hunger pangs."</p>
                     <div className="flex gap-1 mt-2">
                        {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="black" />)}
                     </div>
                  </div>
               </div>
               <div>
                  <h2 className="text-4xl font-black text-white mb-6">WHY MOONZY?</h2>
                  <ul className="space-y-8">
                     <li className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center flex-shrink-0">
                           <Moon className="text-accent-blue" />
                        </div>
                        <div>
                           <h3 className="text-xl font-bold text-white mb-2">Made for the Night</h3>
                           <p className="text-stone-400">Light enough to sleep on, tasty enough to stay up for. No heavy feeling, just pure crunch.</p>
                        </div>
                     </li>
                     <li className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center flex-shrink-0">
                           <div className="w-6 h-6 rounded-full border-2 border-accent-pink" />
                        </div>
                        <div>
                           <h3 className="text-xl font-bold text-white mb-2">Millet Magic</h3>
                           <p className="text-stone-400">Ancient grains that are naturally gluten-free and packed with nutrients. Smart snacking.</p>
                        </div>
                     </li>
                  </ul>
                  <div className="mt-10">
                     <Link to="/about" className="text-white border-b border-white hover:text-accent-pink hover:border-accent-pink transition-colors pb-1 font-bold">
                        Read our story
                     </Link>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
               <div>
                  <span className="text-accent-pink font-bold uppercase tracking-wider text-sm">Our Favorites</span>
                  <h2 className="text-4xl font-black text-white mt-2">TRENDING NOW</h2>
               </div>
               <Link to="/shop" className="hidden md:flex items-center gap-2 text-white hover:text-accent-pink transition-colors font-bold">
                  View all <ArrowRight size={20} />
               </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {products.map(product => (
                  <ProductCard key={product.id} product={product} />
               ))}
            </div>
            
            <div className="mt-12 text-center md:hidden">
               <Link to="/shop" className="inline-block bg-white text-black px-6 py-3 rounded-full font-bold">
                  Shop All Flavors
               </Link>
            </div>
         </div>
      </section>

      {/* Blog Preview */}
      <section className="py-24 bg-stone-900 border-t border-white/5">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-black text-white mb-12 text-center">THE LATE NIGHT CHRONICLES</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {blogPosts.map(post => (
                  <Link key={post.id} to="/blog" className="group block">
                     <article className="bg-stone-950 rounded-2xl p-8 border border-white/5 hover:border-white/20 transition-all h-full flex flex-col">
                        <span className="text-stone-500 text-sm mb-4 block">{post.date}</span>
                        <h3 className="text-xl font-bold text-white mb-4 group-hover:text-accent-blue transition-colors">
                           {post.title}
                        </h3>
                        <p className="text-stone-400 mb-6 flex-grow">
                           {post.excerpt}
                        </p>
                        <span className="text-white font-bold text-sm uppercase tracking-wider group-hover:underline">Read Article</span>
                     </article>
                  </Link>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};
