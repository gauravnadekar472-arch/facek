import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// CORS - allow only teri frontend site
app.use(cors({
  origin: "https://ts-eagleai.netlify.app", // yaha tera Netlify URL
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// Preflight OPTIONS request handle
app.options("*", cors());

// Routes
app.get("/", (req, res) => {
  res.send("✅ EagleAI server is running");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ reply: "Message missing" });

    // Test reply
    res.json({ reply: `🤖 EagleAI reply: ${message}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ EagleAI server running on port ${PORT}`);
});
