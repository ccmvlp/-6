const User = require('../models/User');
exports.getAllUsers = async (req, res) => {
  const users = await User.find();
  res.render('userForm', { users, title: 'Пользователи' });
};
exports.createUser = async (req, res) => {
  await User.create(req.body);
  res.redirect('/users');
};