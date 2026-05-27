import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json());

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_KEY
});

// API key simple
const API_KEYS = ["dev-1"];

app.use((req, res, next) => {
  if (!API_KEYS.includes(req.headers["x-api-key"])) {
    return res.status(401).send("Unauthorized");
  }
  next();
});

app.post("/chat", async (req, res) => {
  const { messages } = req.body;

  const response = await client.chat.completions.create({
    model: "meta-llama/llama-3-8b-instruct",
    messages
  });

  res.json(response);
});


app.listen(3000, "0.0.0.0", () => {
``
  console.log("server running on port 3000");
});