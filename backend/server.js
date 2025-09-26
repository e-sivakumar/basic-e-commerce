import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import productsRouter from "./routes/productRoutes.js";
import ordersRouter from "./routes/orderRoutes.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors())
app.use(express.json());

// Serve static images
app.use("/images", express.static(path.join(__dirname, "images")));

// Routes
app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);

// Ping
app.get("/", (req, res) => {
  res.json({ message: "Backend running ✅" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at Port:${PORT}`);
});
