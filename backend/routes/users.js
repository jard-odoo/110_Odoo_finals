var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  const items = [{ abd: 'somedata' }];
  const limit = req.query.limit || items.length;

  res.status(200).json({
      success: true,
      data: items,
      count: items.length,
      requestedLimit: limit
    });
});

module.exports = router;
