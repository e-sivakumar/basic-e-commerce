import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ordersFile = path.join(__dirname, "../data/orders.json");

export function createOrder(req, res) {
  try {
    const { user, items, total } = req.body;

    if (!user?.firstName || !user?.lastName || !user?.address) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }

    const newOrder = {
      id: Date.now(),
      user,
      items,
      total,
      createdAt: new Date().toISOString(),
    };

    console.log("New Order:", newOrder);

    if (!fs.existsSync(ordersFile)) {
      fs.writeFileSync(ordersFile, "[]", "utf-8");
    }

    const data = fs.readFileSync(ordersFile, "utf-8");
    
    let orders = [];
    if(data){
        orders = JSON.parse(data);
    }
    
    orders.push(newOrder);
    fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));

    res.json({ success: true, message: "Order placed successfully" });
  } catch (err) {
    console.error("Failed to place order:", err);
    res.status(500).json({ success: false, message: "Failed to place order" });
  }
}
