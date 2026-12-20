import "dotenv/config";
import express from "express";

const app = express();
const port = process.env.PORT;

app.get("/api/health", (req, res) => {
  res.status(200).json({ message: "ok" });
});

app.listen(port, (error) => {
  if (error) {
    console.error("Failed to start server:", error);
    return;
  }
  console.log(`Server running on http://localhost:${port}`);
});
