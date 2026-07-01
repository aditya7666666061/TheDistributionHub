import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        sku: { type: String },
        name: { type: String },
        variant: {
          color: { type: String },
          size: { type: String }
        },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }
      }
    ],

    payment: {
      method: { type: String, default: "COD" },
      status: { type: String, default: "pending" }
    },

    status: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered"],
      default: "Pending"
    },

    totals: {
      subtotal: { type: Number, default: 0 },
      discount: { type: Number, default: 0 },
      tax: { type: Number, default: 0 },
      grand_total: { type: Number, default: 0 }
    },

    shippingAddress: { type: Object }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);

