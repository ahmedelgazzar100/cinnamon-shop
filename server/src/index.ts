import "dotenv/config";
import db from "./db/pool.js";
import express from "express";
import cors from "cors";
import { productsRouter } from "./routes/products.routes.js";

const app = express();
const port = process.env.PORT;
const clientUrl = process.env.CLIENT_URL;
if (!clientUrl) {
  throw new Error("CLIENT_URL is not defined in .env");
}
app.use(express.json());
app.use(
  cors({
    origin: [clientUrl],
    credentials: true,
    maxAge: 600,
  }),
);
app.use("/api/products", productsRouter);

app.get("/api/health", async (req, res) => {
  await db.query("SELECT 1");
  res.status(200).json({ status: "ok" });
});

app.listen(port, (error) => {
  if (error) {
    console.error("Failed to start server:", error);
    return;
  }
  console.log(`Server running on http://localhost:${port}`);
});
