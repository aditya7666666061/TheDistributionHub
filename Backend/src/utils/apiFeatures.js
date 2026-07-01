export class ApiFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  filterByCategory() {
    const category = this.queryString.category;
    if (category) {
      this.query = this.query.where({
        $or: [{ "category.main": category }, { "category.sub": category }],
      });
    }
    return this;
  }

  filterByPrice() {
    const { minPrice, maxPrice } = this.queryString;
    const min = minPrice !== undefined ? Number(minPrice) : undefined;
    const max = maxPrice !== undefined ? Number(maxPrice) : undefined;

    if (Number.isFinite(min) || Number.isFinite(max)) {
      const sellingPrice = {};
      if (Number.isFinite(min)) sellingPrice.$gte = min;
      if (Number.isFinite(max)) sellingPrice.$lte = max;

      this.query = this.query.where({ "pricing.selling_price": sellingPrice });
    }

    return this;
  }

  search() {
    const search = this.queryString.search;
    if (search) {
      const safe = String(search).trim();
      this.query = this.query.find({
        $or: [
          { name: { $regex: safe, $options: "i" } },
          { slug: { $regex: safe, $options: "i" } },
          { tags: { $elemMatch: { $regex: safe, $options: "i" } } },
          { "description.short": { $regex: safe, $options: "i" } },
          { "description.long": { $regex: safe, $options: "i" } },
        ],
      });
    }
    return this;
  }

  sort() {
    const sort = this.queryString.sort;
    if (!sort) return this;

    if (sort === "price") {
      this.query = this.query.sort({ "pricing.selling_price": 1 });
    } else if (sort === "priceDesc") {
      this.query = this.query.sort({ "pricing.selling_price": -1 });
    } else if (sort === "rating") {
      this.query = this.query.sort({ "ratings.average": -1 });
    }

    return this;
  }

  paginate() {
    const page = Number(this.queryString.page) || 1;
    const limit = Number(this.queryString.limit) || 10;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}
