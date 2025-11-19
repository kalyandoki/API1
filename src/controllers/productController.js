// const Product = require("../models/Product");

// exports.createProduct = async (req, res) => {
//   try {
//     const product = await Product.create(req.body);
//     res.json({ success: true, product });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };

// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.find();
//     res.json({ success: true, products });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };

const Product = require("../models/Product");

exports.createProduct = async (req, res) => {
  try {
    const { title, price, description } = req.body;

    const imageUrl = req.file ? req.file.path : null; // <— cloudinary url

    const product = await Product.create({
      title,
      price,
      description,
      image: imageUrl,
    });

    res.json({ success: true, product });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json({ success: true, products });
};
