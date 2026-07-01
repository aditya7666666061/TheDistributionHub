import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    main: { type: String, required: true },
    sub: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);

