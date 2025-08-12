var express = require('express');
var router = express.Router();

router.get('/', async function(req, res, next) {
  // const items = await DB.transaction( async (trx) => await trx('product').select('*'));
  const topProductcategories = await DB.transaction( async (trx) => await 
  // trx('users')
  //   .rightJoin('product', 'users.id', 'product.user_id')
  //   .where('users.email', req.user.email)
  //   .countDistinct('product.id as ordered')
  //   .groupBy('product.category').select('name','ordered')
  trx('users')
  .rightJoin('product', 'users.id', 'product.user_id')
  .where('users.email', req.user.email)
  .select('product.category', 'product.name') // non-aggregated columns
  .countDistinct('product.id as ordered')     // aggregated column
  .groupBy('product.category', 'product.name')

  // trx('users').rightJoin('product','users.id','=','user_id').where('email', '=', req.user.email).count('distinct product.id as ordered').groupBy('category')
  );
  const topProducts = topProductcategories;
  const topCustomers = topProductcategories;
  res.status(200).json({
      success: true,
      data: {topProductcategories, topProducts,topCustomers },
      // count: topProductcategories.length
    });
});

router.put('/', async function (req, res, next) {
  const product = req.body;
  await DB.transaction( async (trn) =>('product').insert(product));
  res.status(200).json({
    success: true
  })
})

module.exports = router;
