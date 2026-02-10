import React from "react";
import { motion } from "motion/react";
import { Moon } from "lucide-react";

export const About = () => {
  return (
    <div className="bg-stone-950 min-h-screen pt-32 pb-20">
       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
          >
             <div className="w-24 h-24 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-10 rotate-12">
                <Moon size={48} fill="currentColor" />
             </div>
             
             <h1 className="text-5xl md:text-7xl font-black text-white mb-8">THE NIGHT SHIFT</h1>
             
             <div className="prose prose-invert prose-lg mx-auto text-stone-300">
                <p className="text-xl leading-relaxed mb-8">
                   Moonzy was born out of a simple problem: <strong>The 2 AM Hunger.</strong>
                </p>
                <p className="mb-8">
                   We've all been there. It's late, you're binge-watching your favorite series, gaming with friends, or burning the midnight oil on a project. And then it hits you—the craving for something crunchy, spicy, and satisfying.
                </p>
                <p className="mb-8">
                   But your options? Greasy chips that make you feel heavy, or boring "healthy" snacks that taste like cardboard.
                </p>
                <p className="mb-12">
                   Enter <strong>Moonzy</strong>. We took the ancient goodness of Millets (Jowar, Bajra, Ragi) and blasted them with bold, chaotic flavors like <em>Bangkok Binge</em> and <em>Mumbai Masala</em>. 
                </p>
             </div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
             <div className="p-8 bg-stone-900 rounded-3xl border border-white/5">
                <h3 className="text-2xl font-black text-white mb-4">0% GUILT</h3>
                <p className="text-stone-400">Baked, not fried. High in fiber, low in regret.</p>
             </div>
             <div className="p-8 bg-stone-900 rounded-3xl border border-white/5">
                <h3 className="text-2xl font-black text-white mb-4">100% FLAVOR</h3>
                <p className="text-stone-400">Spices sourced from the streets that never sleep.</p>
             </div>
             <div className="p-8 bg-stone-900 rounded-3xl border border-white/5">
                <h3 className="text-2xl font-black text-white mb-4">FUTURE FOOD</h3>
                <p className="text-stone-400">Millets are sustainable, water-efficient, and planet-friendly.</p>
             </div>
          </div>
       </div>
    </div>
  );
};
