import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { blogPosts } from "../data";

export const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Article Not Found</h2>
          <button
            onClick={() => navigate("/blog")}
            className="text-accent-pink hover:text-white transition-colors underline"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-950 min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/blog"
          className="inline-flex items-center gap-2 text-stone-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Articles
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <header className="mb-12 text-center">
             <div className="flex items-center justify-center gap-6 text-stone-500 text-sm mb-6">
                <span className="flex items-center gap-2"><Calendar size={16} /> {post.date}</span>
                <span className="flex items-center gap-2"><Clock size={16} /> 5 min read</span>
             </div>
             <h1 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
               {post.title}
             </h1>
             <p className="text-xl text-stone-300 max-w-2xl mx-auto leading-relaxed">
               {post.excerpt}
             </p>
          </header>

          <div className="w-full aspect-video rounded-3xl overflow-hidden mb-12 border border-white/10 shadow-2xl">
             <img 
               src={post.image} 
               alt={post.title} 
               className="w-full h-full object-cover"
             />
          </div>

          <div 
            className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:text-white prose-p:text-stone-300 prose-a:text-accent-pink hover:prose-a:text-white prose-strong:text-white"
            dangerouslySetInnerHTML={{ __html: post.content || "" }}
          />

          <div className="mt-16 pt-12 border-t border-white/10">
             <h3 className="text-2xl font-bold text-white mb-8">More to Read</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts
                  .filter(p => p.id !== post.id)
                  .slice(0, 2)
                  .map(related => (
                    <Link key={related.id} to={`/blog/${related.id}`} className="group block">
                       <div className="bg-stone-900 rounded-xl p-6 border border-white/5 hover:border-white/20 transition-all h-full">
                          <h4 className="text-lg font-bold text-white mb-2 group-hover:text-accent-pink transition-colors">
                            {related.title}
                          </h4>
                          <span className="text-stone-500 text-sm">Read Article &rarr;</span>
                       </div>
                    </Link>
                  ))}
             </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
};
