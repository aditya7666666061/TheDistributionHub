import Product from "../models/Product.js";
import { ApiFeatures } from "../utils/apiFeatures.js";
import slugify from "slugify";

export const getAllProducts = async (req, res, next) => {
  try {
    const baseQuery = Product.find({ status: "active" });
    const features = new ApiFeatures(baseQuery, req.query)
      .filterByCategory()
      .filterByPrice()
      .search()
      .sort()
      .paginate();

    const products = await features.query;
    res.json({
      results: products,
      count: products.length
    });
  } catch (err) {
    next(err);
  }
};

export const getSingleProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ product });
  } catch (err) {
    next(err);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const payload = req.body;

    const slug = payload.slug || slugify(payload.name || "", { lower: true, strict: true });

    const product = await Product.create({
      ...payload,
      slug
    });

    res.status(201).json({ product });
  } catch (err) {
    next(err);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const id = req.params.id;
    const payload = req.body;

    if (payload.name && !payload.slug) {
      payload.slug = slugify(payload.name, { lower: true, strict: true });
    }

    const product = await Product.findByIdAndUpdate(id, payload, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json({ product });
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
  } catch (err) {
    next(err);
  }
};

