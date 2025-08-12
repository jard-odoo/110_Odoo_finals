const knex = require('knex');
require('dotenv').config();

const createDBConnection = () => {
    const db = knex({
    client: 'pg',
    connection: {
        host: process.env.DB_HOST,
            user: process.env.DB_USER,
            port: process.env.DB_PORT,
            database: process.env.DB_DATABASE
    },
    pool: { min: 0, max: 10 }
    });

    global.DB = db;
}

module.exports = createDBConnection;




//   DB.destroy()
//   .then(() => {
//     console.log('Knex connection pool destroyed.');
//   })
//   .catch(err => {
//     console.error('Error destroying Knex connection pool:', err);
//   });