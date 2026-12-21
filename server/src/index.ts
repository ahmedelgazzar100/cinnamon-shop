import "dotenv/config";
import express from "express";
import cors from "cors";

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
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(port, (error) => {
  if (error) {
    console.error("Failed to start server:", error);
    return;
  }
  console.log(`Server running on http://localhost:${port}`);
});
