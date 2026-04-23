import express from "express";

const router = express.Router();

router.post("/chat", async (req, res) => {
  res.status(400).json({ error: "Please use the client-side Gemini implementation for chat." });
});

router.post("/general", async (req, res) => {
  res.status(400).json({ error: "Please use the client-side Gemini implementation for general queries." });
});

export default router;
