import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" }, // ← not required anymore
    productName: { type: String, required: true }, // ← store name directly
    productPrice: { type: Number, required: true }, // ← store price directly
    quantity: { type: Number, required: true, min: 1 },
    totalPrice: { type: Number, required: true },
    status: { type: String, default: "delivered" },
  },
  { timestamps: true },
);

export default mongoose.model("Order", orderSchema);
