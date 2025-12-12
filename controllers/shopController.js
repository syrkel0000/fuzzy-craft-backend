const Shop = require("../models/Shop");

const createProduct = async (req, res) => {
  try {
    const { title, description, price, image, shopeeLink, category } = req.body;

    const product = new Shop({
      title,
      description,
      price,
      image,
      shopeeLink,
      category,
      createdBy: req.userId,
    });

    await product.save();
    res.status(201).json({ message: "Product created", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};

    const products = await Shop.find(filter)
      .populate("createdBy", "username")
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Shop.findById(req.params.id).populate(
      "createdBy",
      "username"
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { title, description, price, image, shopeeLink, category } = req.body;

    const product = await Shop.findByIdAndUpdate(
      req.params.id,
      { title, description, price, image, shopeeLink, category },
      { new: true }
    ).populate("createdBy", "username");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product updated", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Shop.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
