import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    sku: { type: String },
    name: { type: String },
    slug: { type: String },

    description: {
      short: { type: String },
      long: { type: String }
    },

    category: {
      main: { type: String },
      sub: { type: String }
    },

    brand: {
      name: { type: String }
    },

    pricing: {
      mrp: { type: Number },
      selling_price: { type: Number },
      discount_percent: { type: Number }
    },

    inventory: {
      stock: { type: Number, default: 0 },
      track_stock: { type: Boolean, default: false }
    },

    variants: [
      {
        color: { type: String },
        size: { type: String },
        stock: { type: Number }
      }
    ],

    media: {
      images: [
        {
          url: { type: String },
          alt: { type: String }
        }
      ]
    },

    attributes: { type: Object },
    tags: [{ type: String }],

    ratings: {
      average: { type: Number, default: 0 },
      total_reviews: { type: Number, default: 0 }
    },

    status: { type: String, default: "active" }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);

