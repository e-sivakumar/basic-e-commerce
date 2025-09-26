import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const productsFile = path.join(__dirname, "../data/products.json");

export function getProducts(req, res) {
  try {
    const data = fs.readFileSync(productsFile, "utf-8");
    const products = JSON.parse(data);
    res.send(products);
  } catch (err) {
    console.error("Failed to load products:", err);
    res.status(500).json({ success: false, message: "Failed to load products" });
  }
}