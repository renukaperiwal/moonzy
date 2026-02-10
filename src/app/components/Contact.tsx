import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Send, CheckCircle } from "lucide-react";
import { useCartStore } from "../store";
import { toast } from "sonner";
import { projectId, publicAnonKey } from "/utils/supabase/info";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export const Contact = () => {
  const { register, handleSubmit, reset, setValue } = useForm<FormData>();
  const { items, clearCart } = useCartStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  useEffect(() => {
    // If coming from cart, pre-fill message
    if (items.length > 0) {
      const orderSummary = items
        .map((item) => `- ${item.name} (${item.category}) x${item.quantity}`)
        .join("\n");
      
      setValue(
        "message", 
        `Hi Moonzy team,\n\nI'd like to place an order for the following:\n\n${orderSummary}\n\nPlease let me know the total amount and shipping details.\n\nThanks!`
      );
    }
  }, [items, setValue]);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9d08d224/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          ...data,
          cartItems: items,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setIsSuccess(true);
      clearCart();
      toast.success("Order request sent successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-stone-950 pt-32 pb-20 flex items-center justify-center px-4">
        <motion.div 
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="text-center max-w-lg bg-stone-900 p-10 rounded-3xl border border-white/10"
        >
           <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} />
           </div>
           <h2 className="text-3xl font-black text-white mb-4">Message Sent!</h2>
           <p className="text-stone-400 mb-8">
             Thanks for reaching out. Our team will get back to you shortly to confirm your order details and payment.
           </p>
           <button 
             onClick={() => navigate("/")}
             className="bg-white text-stone-950 px-8 py-3 rounded-full font-bold hover:bg-stone-200 transition-colors"
           >
             Back to Home
           </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-stone-950 min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
           <div>
              <h1 className="text-5xl font-black text-white mb-6">SAY HELLO</h1>
              <p className="text-stone-400 text-lg mb-8">
                Want to place a bulk order? Have a question about our ingredients? 
                Or just want to tell us how much you love the spice? We're all ears.
              </p>
              
              <div className="space-y-6">
                 <div className="p-6 bg-stone-900 rounded-2xl border border-white/5">
                    <h3 className="font-bold text-white mb-2">Wholesale Inquiries</h3>
                    <p className="text-stone-400 text-sm">sales@moonzy.com</p>
                 </div>
                 <div className="p-6 bg-stone-900 rounded-2xl border border-white/5">
                    <h3 className="font-bold text-white mb-2">Support</h3>
                    <p className="text-stone-400 text-sm">hello@moonzy.com</p>
                 </div>
              </div>
           </div>

           <div className="bg-stone-900 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                 <div>
                    <label className="block text-sm font-bold text-stone-400 mb-2 uppercase tracking-wider">Your Name</label>
                    <input 
                      {...register("name", { required: true })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-pink transition-colors"
                      placeholder="Jane Doe"
                    />
                 </div>
                 
                 <div>
                    <label className="block text-sm font-bold text-stone-400 mb-2 uppercase tracking-wider">Email Address</label>
                    <input 
                      {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-pink transition-colors"
                      placeholder="jane@example.com"
                    />
                 </div>
                 
                 <div>
                    <label className="block text-sm font-bold text-stone-400 mb-2 uppercase tracking-wider">Message</label>
                    <textarea 
                      {...register("message", { required: true })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-pink transition-colors h-40 resize-none"
                      placeholder="How can we help?"
                    />
                 </div>

                 <button 
                   type="submit"
                   disabled={isSubmitting}
                   className="w-full bg-white text-stone-950 h-14 rounded-full font-black text-lg hover:bg-accent-pink hover:text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                    {isSubmitting ? "Sending..." : <>Send Message <Send size={18} /></>}
                 </button>
              </form>
           </div>
        </div>
      </div>
    </div>
  );
};
