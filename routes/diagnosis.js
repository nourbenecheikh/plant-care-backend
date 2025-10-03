const express = require('express');
const router = express.Router();
const { diagnosePlant } = require('../services/plantservice');

router.post('/', async (req, res) => {
  const { imageBase64 } = req.body;

  try {
    const diagnosis = await diagnosePlant(imageBase64);
    res.json(diagnosis);
  } catch (error) {
    console.error('Erreur diagnostic:', error.message);
    res.status(500).json({ error: 'Impossible de diagnostiquer la plante.' });
  }
});

module.exports = router;
