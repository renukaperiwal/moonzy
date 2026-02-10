import React from "react";
import { Link } from "react-router-dom";
import { Moon, Instagram, Twitter, Facebook } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-stone-950 pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Moon className="text-white fill-white" size={24} />
              <span className="text-2xl font-black tracking-tighter text-white">
                MOONZY
              </span>
            </div>
            <p className="text-stone-400 max-w-xs">
              Millet-based snacks for the night owls. Guilt-free, flavor-packed, and made for your midnight cravings.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Shop</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/shop" className="text-stone-400 hover:text-accent-pink transition-colors">All Snacks</Link>
              </li>
              <li>
                <Link to="/shop?cat=Millet%20Puffs" className="text-stone-400 hover:text-accent-pink transition-colors">Millet Puffs</Link>
              </li>
              <li>
                <Link to="/shop?cat=Millet%20Chips" className="text-stone-400 hover:text-accent-pink transition-colors">Millet Chips</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-stone-400 hover:text-accent-pink transition-colors">Our Story</Link>
              </li>
              <li>
                <Link to="/blog" className="text-stone-400 hover:text-accent-pink transition-colors">Blog</Link>
              </li>
              <li>
                <Link to="/contact" className="text-stone-400 hover:text-accent-pink transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Stay in the loop</h4>
            <p className="text-stone-400 mb-4">Join our late-night club for updates.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                className="bg-stone-900 border border-stone-800 rounded-lg px-4 py-2 text-white w-full focus:outline-none focus:border-accent-pink"
              />
              <button className="bg-white text-stone-950 px-4 py-2 rounded-lg font-bold hover:bg-stone-200 transition-colors">
                Join
              </button>
            </form>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-stone-400 hover:text-white"><Instagram size={20} /></a>
              <a href="#" className="text-stone-400 hover:text-white"><Twitter size={20} /></a>
              <a href="#" className="text-stone-400 hover:text-white"><Facebook size={20} /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-stone-500 text-sm">
          <p>&copy; 2024 Moonzy Snacks. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-300">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
