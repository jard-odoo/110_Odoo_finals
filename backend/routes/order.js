var express = require('express');
const { param } = require('.');
var router = express.Router();

router.get('/:id', async function(req, res, next) {
  const id = req.params.id;
  // const items = await DB.transaction( async (trx) => await trx('product').select('*'));
  const order = await DB.transaction( async (trx) => await 

  trx('orders')
  .where('id', id)
  );
  res.status(200).json({
      success: true,
      data: order,
      // count: topProductcategories.length
    });
});

// router.put('/', async function (req, res, next) {
//   const product = req.body;
//   await DB.transaction( async (trn) =>('product').insert(product));
//   res.status(200).json({
//     success: true
//   })
// })

module.exports = router;
