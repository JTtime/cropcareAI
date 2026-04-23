import express from "express";

const router = express.Router();

router.post("/login", (req, res) => {
  res.json({ status: "success", token: "mock-token", data: { user: { name: "Demo User", email: "demo@example.com" } } });
});

router.post("/signup", (req, res) => {
  res.json({ status: "success", token: "mock-token", data: { user: { name: "Demo User", email: "demo@example.com" } } });
});

router.get("/logout", (req, res) => {
  res.json({ status: "success" });
});

export default router;
