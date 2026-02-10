import bangkokBinge from "../assets/bangkokbinge.png";
import delhiDhamaka from "../assets/dillidhamakamint.png";
import hyderabadiSpice from "../assets/hyderabadispice.png";
import mumbaiMasala from "../assets/mumbaimasala.png";

export type Product = {
  id: string;
  name: string;
  category: "Millet Puffs" | "Millet Chips";
  description: string;
  price: string;
  image: string;
  accentColor: string;
  flavorProfile: string;
};

export const products: Product[] = [
  {
    id: "bangkok-binge",
    name: "Bangkok Binge",
    category: "Millet Puffs",
    description: "A spicy and tangy Thai-inspired flavor that hits the right spot for your late-night cravings. Light, crunchy, and full of zest.",
    price: "₹50",
    image: bangkokBinge,
    accentColor: "#E91E63", // Pink
    flavorProfile: "Spicy & Tangy",
  },
  {
    id: "delhi-dhamaka-mint",
    name: "Dilli Dhamaka Mint",
    category: "Millet Puffs",
    description: "Cool mint meets fiery spices in this explosive flavor combination. A refreshing yet spicy snack perfect for midnight munching.",
    price: "₹50",
    image: delhiDhamaka,
    accentColor: "#D4E157", // Lime/Yellow-Green
    flavorProfile: "Minty & Spicy",
  },
  {
    id: "hyderabadi-spice",
    name: "Hyderabadi Spice",
    category: "Millet Chips",
    description: "Inspired by the royal kitchens of Hyderabad, these chips pack a punch of aromatic spices and bold heat.",
    price: "₹50",
    image: hyderabadiSpice,
    accentColor: "#FF9800", // Orange
    flavorProfile: "Bold & Aromatic",
  },
  {
    id: "mumbai-masala",
    name: "Mumbai Masala",
    category: "Millet Chips",
    description: "The spirit of Mumbai in a chip. A chaotic yet delicious blend of chatpata spices that keeps you coming back for more.",
    price: "₹50",
    image: mumbaiMasala,
    accentColor: "#2196F3", // Blue
    flavorProfile: "Chatpata & Savory",
  },
];

export const blogPosts = [
  {
    id: 1,
    title: "Why Millet is the Ultimate Late-Night Snack",
    excerpt: "Guilt-free munching that's actually good for you. Discover the benefits of ancient grains.",
    date: "Oct 12, 2023",
    image: "https://images.unsplash.com/photo-1563139205-b6d0e303ad58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbWlsbGV0JTIwZ3JhaW5zJTIwc25hY2slMjBib3dsJTIwbmlnaHQlMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzcwNzQzODIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: `
      <p>It's 1 AM. The house is quiet, the world is asleep, but your stomach is wide awake. You want something crunchy, something savory, something satisfying. But the guilt of reaching for that bag of fried potato chips stops you. Enter millet.</p>
      
      <h3>The Ancient Grain Comeback</h3>
      <p>Millet isn't new. It's been around for thousands of years, a staple in diets across Asia and Africa. But recently, it's making a massive comeback, and for good reason. Unlike refined grains that spike your blood sugar and leave you feeling sluggish, millet is a complex carbohydrate. It digests slowly, giving you sustained energy without the crash.</p>

      <h3>Sleep-Friendly Snacking</h3>
      <p>Here's a fun fact: Millet is rich in magnesium. Magnesium is known as the "relaxation mineral" because it helps regulate neurotransmitters that are directly related to sleep. So, munching on Moonzy millet puffs might actually help you drift off easier once you're done binge-watching your favorite series.</p>

      <h3>The Crunch Factor</h3>
      <p>Let's be real—we eat chips for the crunch. Millets naturally puff up into light, airy, and incredibly crispy textures when processed correctly. You get all the satisfaction of a deep-fried snack with a fraction of the fat and calories. It's the smart way to snack at night.</p>
      
      <p>So next time the late-night hunger pangs strike, don't fight them. Just choose better. Choose millet.</p>
    `
  },
  {
    id: 2,
    title: "Top 5 Movies to Watch with Moonzy",
    excerpt: "Curated list of thrillers and comedies that pair perfectly with our spicy flavors.",
    date: "Oct 18, 2023",
    image: "https://images.unsplash.com/photo-1766425597359-08c8f7585ba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRjaGluZyUyMG1vdmllcyUyMGhvbWUlMjB0aGVhdGVyJTIwZWF0aW5nJTIwcG9wY29ybiUyMHNuYWNrcyUyMGRhcmslMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzcwNzQzODIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: `
      <p>A good movie night is incomplete without two things: great company and great snacks. Whether you're flying solo or hosting a watch party, pairing the right flavor with the right genre elevates the experience. Here are our top picks.</p>

      <h3>1. The Suspense Thriller & Dilli Dhamaka Mint</h3>
      <p><strong>Movie Pick:</strong> <em>Gone Girl</em> or <em>Prisoners</em></p>
      <p><strong>The Vibe:</strong> Tense, icy, and sharp. You need a flavor that matches the cool, calculated nature of a thriller but keeps you alert with a spicy kick. The refreshing mint of Dilli Dhamaka keeps your senses sharp while the spice keeps you on the edge of your seat.</p>

      <h3>2. The High-Octane Action & Mumbai Masala</h3>
      <p><strong>Movie Pick:</strong> <em>Mad Max: Fury Road</em> or <em>RRR</em></p>
      <p><strong>The Vibe:</strong> Chaos, energy, and pure masala. Mumbai Masala is the perfect companion for over-the-top action sequences. It's a flavor explosion that matches the on-screen pyrotechnics.</p>

      <h3>3. The Rom-Com & Bangkok Binge</h3>
      <p><strong>Movie Pick:</strong> <em>Crazy Rich Asians</em> or <em>The Palm Springs</em></p>
      <p><strong>The Vibe:</strong> Sweet, spicy, and a little exotic. Bangkok Binge has that tangy zest that pairs perfectly with the ups and downs of a modern romance. It's fun, light, and impossible to hate.</p>

      <h3>4. The Horror Marathon & Hyderabadi Spice</h3>
      <p><strong>Movie Pick:</strong> <em>Hereditary</em> or <em>The Conjuring</em></p>
      <p><strong>The Vibe:</strong> Intense heat. When you're sweating from fear, you might as well sweat from spice. The bold aromatic heat of Hyderabadi Spice will distract you just enough from the jump scares.</p>

      <h3>5. The Sci-Fi Mind-Bender & Plain Salted (Coming Soon)</h3>
      <p><strong>Movie Pick:</strong> <em>Inception</em> or <em>Interstellar</em></p>
      <p><strong>The Vibe:</strong> Sometimes, the plot is so complex you can't be distracted by complex flavors. You need a steady rhythm of crunch to help your brain process the physics of black holes.</p>
    `
  },
  {
    id: 3,
    title: "The Science of Cravings",
    excerpt: "Why do we get hungry at 2 AM? We dive into the biology of late-night snacking.",
    date: "Oct 25, 2023",
    image: "https://images.unsplash.com/photo-1612518310375-df2f0610ea05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBsb29raW5nJTIwaW50byUyMG9wZW4lMjBmcmlkZ2UlMjBhdCUyMG5pZ2h0JTIwbGF0ZSUyMG5pZ2h0JTIwc25hY2slMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzcwNzQzODIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: `
      <p>We've all been there. You ate a sensible dinner at 8 PM. But come midnight, you're standing in front of the open fridge, bathed in its cold LED light, scanning the shelves for something—anything—to eat.</p>

      <h3>The Ghrelin Gremlin</h3>
      <p>Your body has a "hunger hormone" called ghrelin. Levels of ghrelin naturally rise in the evening. This is an evolutionary trait; our ancestors needed to stock up on calories before the long, cold night. Your body is basically telling you, "Winter is coming (or just 8 hours of sleep), so eat up!"</p>

      <h3>The Brain on 'Tired'</h3>
      <p>When you're sleep-deprived, your brain's frontal lobe (the part responsible for decision-making and impulse control) takes a backseat. Meanwhile, the amygdala (the reward center) lights up like a Christmas tree. This means you have less willpower to say no to snacks, and the reward you get from eating them feels even more intense.</p>

      <h3>Why Salt and Crunch?</h3>
      <p>Notice how you rarely crave steamed broccoli at 2 AM? You want salt, fat, and crunch. This is your body seeking high-density energy sources. The crunch specifically is stress-relieving; the act of chewing hard foods can actually lower cortisol levels.</p>

      <p>The solution? Don't fight the biology, hack it. Find a snack that satisfies the crave for crunch and savory flavors without loading you up with empty calories. That's exactly why we created Moonzy.</p>
    `
  },
];
