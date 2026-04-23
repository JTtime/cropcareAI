import express from "express";
import multer from "multer";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get("/infopredict", (req, res) => {
  res.status(400).json({ error: "Please use the client-side Gemini implementation for recommendations." });
});

router.post("/detect-crop-disease", upload.single("image"), (req, res) => {
  res.status(400).json({ error: "Please use the client-side Gemini implementation for disease detection." });
});

export default router;
