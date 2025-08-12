var express = require('express');
var router = express.Router();

/* GET home page. */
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

router.get('/dashboard', function(req, res, next) {
  const user = req.user;
  DB('users').where('id','=',req.user.id).select('*');
});

module.exports = router;
