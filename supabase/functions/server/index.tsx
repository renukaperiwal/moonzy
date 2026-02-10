import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-9d08d224/health", (c) => {
  return c.json({ status: "ok" });
});

app.post("/make-server-9d08d224/contact", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, message, cartItems, timestamp } = body;
    
    // Create a unique key for the order
    const orderId = `order:${Date.now()}:${Math.random().toString(36).substring(7)}`;
    
    // Store in KV
    await kv.set(orderId, {
      name,
      email,
      message,
      cartItems,
      timestamp,
      status: 'pending'
    });
    
    console.log(`New order received: ${orderId}`);
    
    return c.json({ success: true, orderId });
  } catch (error) {
    console.error("Error processing contact form:", error);
    return c.json({ success: false, error: "Internal Server Error" }, 500);
  }
});

Deno.serve(app.fetch);