const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Reviews route' });
});

module.exports = router;
