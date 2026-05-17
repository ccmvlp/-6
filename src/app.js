require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const productsController = require('./controllers/ProductsController');
const usersController = require('./controllers/UsersController');

app.get('/products', productsController.getAllProducts);
app.post('/products', productsController.createProduct);
app.get('/users', usersController.getAllUsers);
app.post('/users', usersController.createUser);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});