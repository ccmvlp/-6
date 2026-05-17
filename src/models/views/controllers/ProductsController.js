const Product = require('../models/Product');
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    if (req.accepts('json')) return res.json(products);
    res.render('productList', { products, title: 'Каталог товаров' });
  } catch (err) {
    res.status(500).render('error', { message: err.message });
  }
};
exports.createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.redirect('/products');
  } catch (err) {
    res.status(400).render('error', { message: err.message });
  }
};