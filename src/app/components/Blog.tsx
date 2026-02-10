import React from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../data";
import { ArrowRight } from "lucide-react";

export const Blog = () => {
  return (
    <div className="bg-stone-950 min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 text-center tracking-tighter">
          READS FOR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">INSOMNIACS</span>
        </h1>
        <p className="text-xl text-stone-400 text-center max-w-2xl mx-auto mb-16">
          Musings on midnight cravings, movie marathons, and the science of sleep (or lack thereof).
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           {blogPosts.map((post) => (
             <Link key={post.id} to={`/blog/${post.id}`} className="group">
                <article className="flex flex-col h-full">
                   <div className="bg-stone-900 aspect-video rounded-3xl mb-6 overflow-hidden border border-white/5 relative">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10" />
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />
                   </div>
                   
                   <div className="flex-grow">
                      <div className="flex items-center gap-4 mb-4 text-stone-500 text-sm font-medium uppercase tracking-wider">
                         <span>{post.date}</span>
                         <span className="w-1 h-1 bg-stone-500 rounded-full" />
                         <span>5 min read</span>
                      </div>
                      <h2 className="text-3xl font-black text-white mb-4 group-hover:text-accent-pink transition-colors leading-tight">
                         {post.title}
                      </h2>
                      <p className="text-stone-400 text-lg mb-6 line-clamp-3 leading-relaxed">
                         {post.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-2 text-white border-b border-white pb-1 font-bold group-hover:text-accent-pink group-hover:border-accent-pink transition-colors">
                         Read full story <ArrowRight size={18} />
                      </span>
                   </div>
                </article>
             </Link>
           ))}
        </div>
      </div>
    </div>
  );
};
