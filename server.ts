import express from "express";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // MongoDB Connection
  const MONGODB_URI = process.env.MONGODB_URI;
  
  if (MONGODB_URI && !MONGODB_URI.includes("<username>")) {
    mongoose.connect(MONGODB_URI)
      .then(() => console.log("✅ Connected to MongoDB"))
      .catch(err => {
        if (err.message.includes("authentication failed") || err.message.includes("bad auth")) {
          console.error("❌ MongoDB Auth Failed: Please check your username and password in the MONGODB_URI secret.");
        } else {
          console.error("❌ MongoDB connection error:", err.message);
        }
      });
  } else {
    console.warn("⚠️ MONGODB_URI is either missing or contains placeholders (<username>/<password>).");
    console.warn("👉 Action Required: Update the MONGODB_URI in your AI Studio Secrets panel with real credentials.");
    console.log("ℹ️ Contact form will operate in 'Demo Mode' (logging to console only).");
  }

  // Contact Schema
  const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  });

  const Contact = mongoose.model("Contact", contactSchema);

  // Middleware
  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      
      // Check if MongoDB is connected
      if (mongoose.connection.readyState !== 1) {
        console.log("Contact form submission (Demo Mode - No DB Connection):", req.body);
        return res.status(200).json({ 
          message: "Message received! (Note: DB not connected, check server logs for details)" 
        });
      }

      const newContact = new Contact({ name, email, subject, message });
      await newContact.save();
      
      res.status(201).json({ message: "Message sent successfully!" });
    } catch (error) {
      console.error("Error saving contact message:", error);
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
