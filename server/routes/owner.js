const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Owner route' });
});

module.exports = router;
