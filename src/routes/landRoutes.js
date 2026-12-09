const express = require('express');
const {
  getLands, getAllLandsAdmin, getLand, createLand, updateLand, deleteLand,
} = require('../controllers/landController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/',            getLands);                    // public
router.get('/admin/all',   protect, getAllLandsAdmin);   // must come before '/:id'
router.get('/:id',         getLand);                     // public
router.post('/',           protect, createLand);
router.put('/:id',         protect, updateLand);
router.delete('/:id',      protect, deleteLand);

module.exports = router;
