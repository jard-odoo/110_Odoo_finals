async function setupUsersTable(knex) {
  const exists = await knex.schema.hasTable('users');
  if (!exists) {
    await knex.schema.createTable('users', table => {
      table.increments('id').primary();
      table.string('email').unique().notNullable();
      table.string('password').notNullable(); // store bcrypt hash here
      table.integer('phonenumber');
      table.enu('type', ['customer', 'end_user']).notNullable().defaultTo('customer');
      table.boolean('isActive').defaultTo(true);
      table.timestamps(true, true); // created_at, updated_at
    });
    console.log('Users table created');
  } else {
    console.log('Users table already exists');
  }
}

async function setupProductTable(knex) {
  const exists = await knex.schema.hasTable('product');
  if (!exists) {
    await knex.schema.createTable('product', table => {
      table.increments('id').primary();
      table.string('description');
      table.enu('units', ['hrs', 'days', 'months']).notNullable().defaultTo('days');
      table.integer('duration').defaultTo(0);
      table.boolean('avaialable').defaultTo(true);
    });
    console.log('Product table created');
  } else {
    console.log('Product table already exists');
  }
}


async function setupContractTable(knex) {
  const exists = await knex.schema.hasTable('contract');
  if (!exists) {
    await knex.schema.createTable('contract', table => {
      table.increments('id').primary();
      table.timestamp('start_time');
      table.timestamp('end_time');
    });
    console.log('Contract table created');
  } else {
    console.log('Contract table already exists');
  }
}



/*
// 1. Create tables without foreign keys
await knex.schema.createTable('tableA', table => {
  table.increments('id').primary();
  // other columns
  table.integer('tableB_id').unsigned().nullable();  // no FK yet
});

await knex.schema.createTable('tableB', table => {
  table.increments('id').primary();
  // other columns
  table.integer('tableA_id').unsigned().nullable();  // no FK yet
});

// 2. Add foreign keys after both tables exist
await knex.schema.alterTable('tableA', table => {
  table.foreign('tableB_id').references('tableB.id').onDelete('SET NULL');
});

await knex.schema.alterTable('tableB', table => {
  table.foreign('tableA_id').references('tableA.id').onDelete('SET NULL');
});
*/

const removeALlTables = async (knex) => {
  await knex.schema.dropTableIfExists('users');
  await knex.schema.dropTableIfExists('product');
  await knex.schema.dropTableIfExists('contract');
}

const createAllTables = async () => {
  // await removeALlTables(DB);

    await setupUsersTable(DB);
    await setupProductTable(DB);
    await setupContractTable(DB);
}

module.exports =  createAllTables;