const express = require('express');
const router = express.Router();

let users = [
  { id: 1, name: 'Omar' },
  { id: 2, name: 'Sara' }
];

router.get('/', (req, res) => {
  res.json(users);
});

router.post('/', (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  const newUser = {
    id: users.length + 1,
    name
  };

  users.push(newUser);

  res.status(201).json(newUser);
});

module.exports = router;

